import type { IBooksService, BookListParams } from '../contracts/books.contract'
import type { Book, Paginated } from '../types'
import { delay } from '../../lib/utils'
import { mockBooks, mockCategories } from './data'

function filterBooks(params?: BookListParams): Book[] {
  let result = [...mockBooks]
  if (params?.categoryId) {
    result = result.filter((b) => b.categoryId === params.categoryId)
  }
  if (params?.query?.trim()) {
    const q = params.query.toLowerCase()
    result = result.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.authors.some((a) => a.name.toLowerCase().includes(q)),
    )
  }
  return result
}

export const mockBooksService: IBooksService = {
  async list(params = {}) {
    await delay(350)
    const filtered = filterBooks(params)
    const page = params.page ?? 1
    const pageSize = params.pageSize ?? 10
    const start = (page - 1) * pageSize
    const items = filtered.slice(start, start + pageSize)
    return {
      items,
      total: filtered.length,
      page,
      pageSize,
    } satisfies Paginated<Book>
  },

  async getById(id) {
    await delay(250)
    const book = mockBooks.find((b) => b.id === id)
    if (!book) throw new Error('Book not found')
    return { ...book }
  },

  async listCategories() {
    await delay(200)
    return [...mockCategories]
  },

  async search(query) {
    await delay(300)
    return filterBooks({ query })
  },

  async getFeatured() {
    await delay(280)
    return mockBooks.filter((b) => b.rating >= 4.6).slice(0, 4)
  },
}