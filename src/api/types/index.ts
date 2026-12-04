export type {
  Order,
  OrderFulfillmentStatus,
  OrderLineItem,
  OrderListParams,
  OrderPaymentStatus,
} from './orders'

import type { OrderFulfillmentStatus } from './orders'

export type BookAvailability = 'available' | 'borrowed' | 'reserved'

export type BorrowStatus = 'active' | 'returned' | 'overdue'

export type Category = {
  id: string
  name: string
  slug: string
  bookCount?: number
}

export type Author = {
  id: string
  name: string
}

export type Book = {
  id: string
  title: string
  subtitle?: string
  description: string
  coverUrl: string
  authors: Author[]
  categoryId: string
  isbn?: string
  pages: number
  publishedYear: number
  availability: BookAvailability
  rating: number
  totalCopies: number
  availableCopies: number
  priceSyp: number
}

export type User = {
  id: string
  name: string
  email: string
  memberId: string
  avatarUrl?: string
}

export type AuthSession = {
  token: string
  user: User
  expiresAt: string
}

export type LoginPayload = {
  email: string
  password: string
}

export type SignUpPayload = {
  name: string
  email: string
  password: string
}

export type BorrowRecord = {
  id: string
  bookId: string
  userId: string
  borrowedAt: string
  dueAt: string
  returnedAt?: string
  status: BorrowStatus
}

export type Reservation = {
  id: string
  bookId: string
  userId: string
  reservedAt: string
  expiresAt: string
}

export type Paginated<T> = {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export type DashboardSummary = {
  totalBooks: number
  activeBorrowedBooks: number
  newOrdersCount: number
  monthlyRevenueSyp: number
  averageLoanDays: number
  ordersThisMonth: number
  /** @deprecated use activeBorrowedBooks */
  activeLoans: number
  overdueLoans: number
  totalMembers: number
  availableCopies: number
  reservationsPending: number
}

export type DailyBorrowStat = {
  label: string
  value: number
}

export type PopularBookStat = {
  bookId: string
  title: string
  borrowCount: number
}

export type RecentOrderRow = {
  id: string
  orderNumber: number
  bookTitle: string
  borrowerName: string
  createdAt: string
  fulfillmentStatus: OrderFulfillmentStatus
}

export type DashboardActivityType = 'borrow' | 'return' | 'reserve' | 'overdue'

export type DashboardActivityItem = {
  id: string
  type: DashboardActivityType
  bookTitle: string
  memberName: string
  memberId: string
  occurredAt: string
}