import type { Post, PostPayload, PreviewPage, Status } from './types'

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

export async function listPosts(status?: Status): Promise<Post[]> {
  const qs = status ? `?status=${encodeURIComponent(status)}` : ''
  return handle<Post[]>(await fetch(`${BASE}/article/${qs}`))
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

export async function fetchPreview(page = 1, perPage = 6): Promise<PreviewPage> {
  return handle<PreviewPage>(
    await fetch(`${BASE}/article/preview?page=${page}&per_page=${perPage}`),
  )
}
