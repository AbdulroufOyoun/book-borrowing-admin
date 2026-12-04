import type { IDashboardService } from '../contracts/dashboard.contract'
import type {
  DailyBorrowStat,
  DashboardSummary,
  PopularBookStat,
  RecentOrderRow,
} from '../types'
import { delay } from '../../lib/utils'
import { mockBooks } from './data'
import { mockOrders } from './orders.data'

const dailyStats: DailyBorrowStat[] = [
  { label: 'السبت', value: 28 },
  { label: 'الأحد', value: 14 },
  { label: 'الإثنين', value: 47 },
  { label: 'الثلاثاء', value: 45 },
  { label: 'الأربعاء', value: 51 },
  { label: 'الخميس', value: 62 },
  { label: 'الجمعة', value: 39 },
]

const popularWeek: PopularBookStat[] = [
  { bookId: 'book-1', title: 'الكيميائي', borrowCount: 62 },
  { bookId: 'book-3', title: 'تاريخ ماع', borrowCount: 51 },
  { bookId: 'book-5', title: 'العادات السبع', borrowCount: 47 },
  { bookId: 'book-2', title: 'تاريخ ماع', borrowCount: 45 },
  { bookId: 'book-4', title: 'أرض الزيكو', borrowCount: 32 },
]

function toRecentRow(order: (typeof mockOrders)[0], bookTitle: string): RecentOrderRow {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    bookTitle,
    borrowerName: order.borrowerName,
    createdAt: order.createdAt,
    fulfillmentStatus: order.fulfillmentStatus,
  }
}

export const mockDashboardService: IDashboardService = {
  async getSummary(): Promise<DashboardSummary> {
    await delay(280)
    const availableCopies = mockBooks.reduce((sum, b) => sum + b.availableCopies, 0)

    return {
      totalBooks: 1248,
      activeBorrowedBooks: 342,
      newOrdersCount: 18,
      monthlyRevenueSyp: 2_400_000,
      averageLoanDays: 4,
      ordersThisMonth: 186,
      activeLoans: 342,
      overdueLoans: 12,
      totalMembers: 1284,
      availableCopies,
      reservationsPending: 8,
    }
  },

  async getDailyBorrowStats() {
    await delay(180)
    return [...dailyStats]
  },

  async getPopularThisWeek() {
    await delay(180)
    return [...popularWeek]
  },

  async getRecentOrders(limit = 6) {
    await delay(220)
    const sorted = [...mockOrders].sort((a, b) => b.orderNumber - a.orderNumber)
    return sorted.slice(0, limit).map((order) => {
      const firstBook = mockBooks.find((b) => b.id === order.items[0]?.bookId)
      const title =
        order.items.length > 1
          ? `${firstBook?.title ?? 'كتاب'} +${order.items.length - 1}`
          : (firstBook?.title ?? '—')
      return toRecentRow(order, title)
    })
  },
}