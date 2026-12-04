import type { Book, BorrowRecord } from '../types'

export interface IBorrowsService {
  listAll(): Promise<BorrowRecord[]>
  listMine(): Promise<BorrowRecord[]>
  borrow(bookId: string): Promise<BorrowRecord>
  renew(borrowId: string): Promise<BorrowRecord>
  returnBook(borrowId: string): Promise<BorrowRecord>
  getBooksForBorrows(records: BorrowRecord[]): Promise<Book[]>
}