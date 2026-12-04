import type { IAuthService } from '../contracts/auth.contract'
import type { IBooksService } from '../contracts/books.contract'
import type { IBorrowsService } from '../contracts/borrows.contract'
import type { IDashboardService } from '../contracts/dashboard.contract'
import type { IOrdersService } from '../contracts/orders.contract'
import { mockAuthService } from '../mocks/mockAuth.service'
import { mockBooksService } from '../mocks/mockBooks.service'
import { mockBorrowsService } from '../mocks/mockBorrows.service'
import { mockDashboardService } from '../mocks/mockDashboard.service'
import { mockOrdersService } from '../mocks/mockOrders.service'
import { httpAuthService } from './httpAuth.service'
import { httpBooksService } from './httpBooks.service'
import { httpBorrowsService } from './httpBorrows.service'
import { httpDashboardService } from './httpDashboard.service'
import { httpOrdersService } from './httpOrders.service'

const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

export const booksService: IBooksService = useMock ? mockBooksService : httpBooksService
export const borrowsService: IBorrowsService = useMock
  ? mockBorrowsService
  : httpBorrowsService
export const authService: IAuthService = useMock ? mockAuthService : httpAuthService
export const dashboardService: IDashboardService = useMock
  ? mockDashboardService
  : httpDashboardService
export const ordersService: IOrdersService = useMock
  ? mockOrdersService
  : httpOrdersService

export type Services = {
  books: IBooksService
  borrows: IBorrowsService
  auth: IAuthService
  dashboard: IDashboardService
  orders: IOrdersService
}

export const services: Services = {
  books: booksService,
  borrows: borrowsService,
  auth: authService,
  dashboard: dashboardService,
  orders: ordersService,
}