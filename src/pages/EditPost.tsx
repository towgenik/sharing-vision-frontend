import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPost, updatePost } from '../api'
import type { PostPayload, Status } from '../types'
import { VALIDATION } from '../types'

export default function EditPost() {
  const { id } = useParams()
  const nav = useNavigate()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState<Status>('draft')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const postId = Number(id)

  useEffect(() => {
    if (!Number.isFinite(postId) || postId < 1) return
    void (async () => {
      try {
        const p = await getPost(postId)
        setTitle(p.Title)
        setCategory(p.Category)
        setContent(p.Content)
        setStatus(p.Status === 'thrash' ? 'draft' : p.Status)
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e))
      }
    })()
  }, [postId])

  const submit = async () => {
    setError('')
    if (title.trim().length < VALIDATION.titleMin) {
      setError(`Title must be at least ${VALIDATION.titleMin} characters.`)
      return
    }
    if (category.trim().length < VALIDATION.categoryMin) {
      setError(`Category must be at least ${VALIDATION.categoryMin} characters.`)
      return
    }
    if (content.trim().length < VALIDATION.contentMin) {
      setError(`Content must be at least ${VALIDATION.contentMin} characters.`)
      return
    }
    const payload: PostPayload = {
      Title: title,
      Category: category,
      Content: content,
      Status: status,
    }
    setBusy(true)
    try {
      await updatePost(postId, payload)
      nav('/')
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <h2>Edit Post #{postId}</h2>
      {error && <p className="error">{error}</p>}
      <div className="form-field">
        <label>Title *</label>
        <input value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Category</label>
        <input value={category} maxLength={100} onChange={(e) => setCategory(e.target.value)} />
      </div>
      <div className="form-field">
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
          <option value="draft">Draft</option>
          <option value="publish">Published</option>
          <option value="thrash">Trashed</option>
        </select>
      </div>
      <div className="form-field">
        <label>Content</label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <button className="btn" disabled={busy} onClick={() => void submit()}>
        {busy ? 'Saving…' : 'Save Changes'}
      </button>{' '}
      <button className="btn ghost" onClick={() => nav('/')}>
        Cancel
      </button>
    </div>
  )
}
