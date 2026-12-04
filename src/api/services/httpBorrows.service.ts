import { apiClient } from '../client'
import type { IBorrowsService } from '../contracts/borrows.contract'
import type { Book, BorrowRecord } from '../types'

export const httpBorrowsService: IBorrowsService = {
  listAll() {
    return apiClient<BorrowRecord[]>('/borrows')
  },
  listMine() {
    return apiClient<BorrowRecord[]>('/borrows/mine')
  },
  borrow(bookId) {
    return apiClient<BorrowRecord>('/borrows', {
      method: 'POST',
      body: JSON.stringify({ bookId }),
    })
  },
  renew(borrowId) {
    return apiClient<BorrowRecord>(`/borrows/${borrowId}/renew`, { method: 'POST' })
  },
  returnBook(borrowId) {
    return apiClient<BorrowRecord>(`/borrows/${borrowId}/return`, { method: 'POST' })
  },
  async getBooksForBorrows(records) {
    const books = await Promise.all(
      records.map((r) => apiClient<Book>(`/books/${r.bookId}`)),
    )
    return books
  },
}