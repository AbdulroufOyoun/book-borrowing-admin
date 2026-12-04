import { apiClient } from '../client'
import type { IDashboardService } from '../contracts/dashboard.contract'
import type {
  DailyBorrowStat,
  DashboardSummary,
  PopularBookStat,
  RecentOrderRow,
} from '../types'

export const httpDashboardService: IDashboardService = {
  getSummary() {
    return apiClient<DashboardSummary>('/dashboard/summary')
  },
  getDailyBorrowStats() {
    return apiClient<DailyBorrowStat[]>('/dashboard/daily-borrows')
  },
  getPopularThisWeek() {
    return apiClient<PopularBookStat[]>('/dashboard/popular')
  },
  getRecentOrders(limit = 6) {
    return apiClient<RecentOrderRow[]>(`/dashboard/recent-orders?limit=${limit}`)
  },
}