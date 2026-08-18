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

export interface PreviewPage {
  data: Post[]
  page: number
  per_page: number
  total: number
  total_pages: number
}

export const STATUS_LABELS: Record<Status, string> = {
  publish: 'Published',
  draft: 'Drafts',
  thrash: 'Trashed',
}
