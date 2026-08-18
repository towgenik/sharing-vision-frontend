import type { ListResult, Post, PostPayload, PreviewPage, Status } from './types'

const BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? '/api'

async function handle<T>(r: Response): Promise<T> {
  if (!r.ok) {
    let msg = r.statusText
    try {
      const j = (await r.json()) as { error?: string }
      if (j.error) msg = j.error
    } catch {
      /* keep statusText */
    }
    throw new Error(`${r.status}: ${msg}`)
  }
  return r.json() as Promise<T>
}

/**
 * List articles with the spec pagination: GET /article/{limit}/{offset}.
 * Optional status filter. Body is the JSON array; the total row count is
 * read from the X-Total-Count response header.
 */
export async function listPosts(
  status?: Status,
  limit = 100,
  offset = 0,
): Promise<ListResult> {
  const qs = status ? `?status=${encodeURIComponent(status)}` : ''
  const r = await fetch(`${BASE}/article/${limit}/${offset}${qs}`)
  if (!r.ok) return handle<never>(r)
  const data = (await r.json()) as Post[]
  const total = Number(r.headers.get('X-Total-Count') ?? data.length)
  return { data, total }
}

export async function getPost(id: number | string): Promise<Post> {
  return handle<Post>(await fetch(`${BASE}/article/${id}`))
}

export async function createPost(p: PostPayload): Promise<Post> {
  return handle<Post>(
    await fetch(`${BASE}/article/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    }),
  )
}

export async function updatePost(id: number, p: PostPayload): Promise<Post> {
  return handle<Post>(
    await fetch(`${BASE}/article/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    }),
  )
}

export async function trashPost(id: number): Promise<void> {
  const r = await fetch(`${BASE}/article/${id}`, { method: 'DELETE' })
  if (!r.ok) await handle<never>(r)
}

/** Published articles, paginated — used by the Preview page. */
export async function fetchPreview(page = 1, perPage = 6): Promise<PreviewPage> {
  const { data, total } = await listPosts('publish', perPage, (page - 1) * perPage)
  return { data, total, page, per_page: perPage, total_pages: Math.ceil(total / perPage) || 1 }
}
