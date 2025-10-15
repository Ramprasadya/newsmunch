export type Article = {
  id: string
  title: string
  content: string
  excerpt?: string
  category: string // slug from categories
  imageUrl?: string
  createdAt: number
}
