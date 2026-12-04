import type { Book, Category, Paginated } from '../types'

export type BookListParams = {
  page?: number
  pageSize?: number
  categoryId?: string
  query?: string
}

export interface IBooksService {
  list(params?: BookListParams): Promise<Paginated<Book>>
  getById(id: string): Promise<Book>
  listCategories(): Promise<Category[]>
  search(query: string): Promise<Book[]>
  getFeatured(): Promise<Book[]>
}