import { apiClient } from '../client'
import type { IBooksService } from '../contracts/books.contract'
import type { Book, Category, Paginated } from '../types'

export const httpBooksService: IBooksService = {
  list(params = {}) {
    const search = new URLSearchParams()
    if (params.page) search.set('page', String(params.page))
    if (params.pageSize) search.set('pageSize', String(params.pageSize))
    if (params.categoryId) search.set('categoryId', params.categoryId)
    if (params.query) search.set('q', params.query)
    const qs = search.toString()
    return apiClient<Paginated<Book>>(`/books${qs ? `?${qs}` : ''}`)
  },
  getById(id) {
    return apiClient<Book>(`/books/${id}`)
  },
  listCategories() {
    return apiClient<Category[]>('/categories')
  },
  search(query) {
    return apiClient<Book[]>(`/books/search?q=${encodeURIComponent(query)}`)
  },
  getFeatured() {
    return apiClient<Book[]>('/books/featured')
  },
}