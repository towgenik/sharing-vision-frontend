import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listPosts, trashPost } from '../api'
import type { Post, Status } from '../types'
import { STATUS_LABELS } from '../types'

const TABS: { key: Status; label: string }[] = [
  { key: 'publish', label: STATUS_LABELS.publish },
  { key: 'draft', label: STATUS_LABELS.draft },
  { key: 'thrash', label: STATUS_LABELS.thrash },
]

export default function Dashboard() {
  const [tab, setTab] = useState<Status>('publish')
  const [posts, setPosts] = useState<Post[]>([])
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')
      const { data } = await listPosts(tab)
      setPosts(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }, [tab])

  useEffect(() => {
    void load()
  }, [load])

  const onTrash = async (id: number) => {
    try {
      await trashPost(id)
      void load()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }

  return (
    <div>
      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? 'active' : ''}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="card">
        {error && <p className="error">{error}</p>}
        {posts.length === 0 && !error ? (
          <p className="empty">No {STATUS_LABELS[tab].toLowerCase()} posts yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Updated</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.Id}>
                  <td>{p.Title}</td>
                  <td>{p.Category || '—'}</td>
                  <td>
                    {new Date(p.Updated_date).toLocaleString(undefined, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </td>
                  <td>
                    <span className={`badge ${p.Status}`}>
                      {STATUS_LABELS[p.Status] ?? p.Status}
                    </span>
                  </td>
                  <td>
                    {tab !== 'thrash' ? (
                      <>
                        <Link className="btn ghost" to={`/edit/${p.Id}`}>
                          Edit
                        </Link>
                        <button className="btn danger" onClick={() => void onTrash(p.Id)}>
                          Move to Trash
                        </button>
                      </>
                    ) : (
                      <span className="muted">In trash</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
