export type Status = 'publish' | 'draft' | 'thrash'

export interface Post {
  Id: number
  Title: string
  Content: string
  Category: string
  Created_date: string
  Updated_date: string
  Status: Status
}

export type PostPayload = {
  Title: string
  Content: string
  Category: string
  Status: Status
}

/** Result of a list call: the page + total row count (header). */
export interface ListResult {
  data: Post[]
  total: number
}

export interface PreviewPage {
  data: Post[]
  page: number
  per_page: number
  total: number
  total_pages: number
}

/** Backend validation bounds (spec §4), mirrored on the client for fast feedback. */
export const VALIDATION = {
  titleMin: 20,
  titleMax: 200,
  contentMin: 200,
  categoryMin: 3,
  categoryMax: 100,
}

export const STATUS_LABELS: Record<Status, string> = {
  publish: 'Published',
  draft: 'Drafts',
  thrash: 'Trashed',
}
