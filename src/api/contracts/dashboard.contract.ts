import type {
  DailyBorrowStat,
  DashboardSummary,
  PopularBookStat,
  RecentOrderRow,
} from '../types'

export interface IDashboardService {
  getSummary(): Promise<DashboardSummary>
  getDailyBorrowStats(): Promise<DailyBorrowStat[]>
  getPopularThisWeek(): Promise<PopularBookStat[]>
  getRecentOrders(limit?: number): Promise<RecentOrderRow[]>
}