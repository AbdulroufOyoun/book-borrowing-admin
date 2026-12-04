import type { IBorrowsService } from '../contracts/borrows.contract'
import type { Book, BorrowRecord } from '../types'
import { delay } from '../../lib/utils'
import { mockBooks, mockBorrows, mockUser } from './data'

export const mockBorrowsService: IBorrowsService = {
  async listAll() {
    await delay(280)
    return [...mockBorrows]
  },

  async listMine() {
    await delay(300)
    return mockBorrows.filter((b) => b.userId === mockUser.id)
  },

  async borrow(bookId) {
    await delay(400)
    const book = mockBooks.find((b) => b.id === bookId)
    if (!book) throw new Error('Book not found')
    if (book.availableCopies < 1) throw new Error('No copies available')

    book.availableCopies -= 1
    if (book.availableCopies === 0) book.availability = 'borrowed'
    else book.availability = 'available'

    const borrowedAt = new Date()
    const dueAt = new Date(borrowedAt)
    dueAt.setDate(dueAt.getDate() + 21)

    const record: BorrowRecord = {
      id: `br-${Date.now()}`,
      bookId,
      userId: mockUser.id,
      borrowedAt: borrowedAt.toISOString(),
      dueAt: dueAt.toISOString(),
      status: 'active',
    }
    mockBorrows.unshift(record)
    return record
  },

  async renew(borrowId) {
    await delay(350)
    const record = mockBorrows.find((b) => b.id === borrowId)
    if (!record) throw new Error('Borrow not found')
    const due = new Date(record.dueAt)
    due.setDate(due.getDate() + 14)
    record.dueAt = due.toISOString()
    return { ...record }
  },

  async returnBook(borrowId) {
    await delay(350)
    const record = mockBorrows.find((b) => b.id === borrowId)
    if (!record) throw new Error('Borrow not found')
    record.status = 'returned'
    record.returnedAt = new Date().toISOString()

    const book = mockBooks.find((b) => b.id === record.bookId)
    if (book) {
      book.availableCopies += 1
      book.availability = 'available'
    }
    return { ...record }
  },

  async getBooksForBorrows(records) {
    await delay(150)
    return records
      .map((r) => mockBooks.find((b) => b.id === r.bookId))
      .filter((b): b is Book => Boolean(b))
  },
}