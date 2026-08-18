import { useCallback, useEffect, useState } from 'react'
import { fetchPreview } from '../api'
import type { Post, PreviewPage } from '../types'

const PER_PAGE = 6

export default function Preview() {
  const [page, setPage] = useState(1)
  const [data, setData] = useState<PreviewPage | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')
      setData(await fetchPreview(page, PER_PAGE))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }, [page])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <div>
      <h2>Published Articles</h2>
      {error && <p className="error">{error}</p>}
      {data && data.data.length === 0 && !error && (
        <p className="empty">No published articles yet.</p>
      )}
      {data?.data.map((p: Post) => (
        <article className="post-card" key={p.Id}>
          <h3>{p.Title}</h3>
          <div className="post-meta">
            <span>{p.Category || 'Uncategorized'}</span>
            <span>{new Date(p.Created_date).toDateString()}</span>
          </div>
          <p style={{ whiteSpace: 'pre-wrap' }}>{p.Content}</p>
        </article>
      ))}
      {data && data.total_pages > 1 && (
        <div className="pager">
          <button
            className="btn ghost"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Prev
          </button>
          <span className="muted">
            Page {data.page} of {data.total_pages} ({data.total} articles)
          </span>
          <button
            className="btn ghost"
            disabled={page >= data.total_pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  )
}
