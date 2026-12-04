import { useEffect, useState } from 'react'
import { dashboardService } from '../api/services'
import type {
  DailyBorrowStat,
  DashboardSummary,
  PopularBookStat,
  RecentOrderRow,
} from '../api/types'
import { DashboardPopularBooks } from '../components/dashboard/DashboardPopularBooks'
import { DashboardRecentOrdersTable } from '../components/dashboard/DashboardRecentOrdersTable'
import { DashboardStatCards } from '../components/dashboard/DashboardStatCards'
import { DashboardTrendChart } from '../components/dashboard/DashboardTrendChart'
import { useAuth } from '../features/auth/AuthContext'

export function DashboardPage() {
  const { user } = useAuth()
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [daily, setDaily] = useState<DailyBorrowStat[]>([])
  const [popular, setPopular] = useState<PopularBookStat[]>([])
  const [orders, setOrders] = useState<RecentOrderRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>()

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      setError(undefined)
      try {
        const [summaryData, dailyData, popularData, ordersData] = await Promise.all([
          dashboardService.getSummary(),
          dashboardService.getDailyBorrowStats(),
          dashboardService.getPopularThisWeek(),
          dashboardService.getRecentOrders(6),
        ])
        if (!active) return
        setSummary(summaryData)
        setDaily(dailyData)
        setPopular(popularData)
        setOrders(ordersData)
      } catch {
        if (active) setError('تعذّر تحميل بيانات لوحة التحكم.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  if (loading) {
    return <p className="text-text-muted">جاري التحميل…</p>
  }

  if (error || !summary) {
    return <p className="text-danger">{error ?? 'اللوحة غير متاحة.'}</p>
  }

  return (
    <div className="space-y-6">
      <div className="rounded-app-xl border border-border bg-surface px-5 py-4 shadow-app-sm">
        <h1 className="text-xl font-bold text-text">
          مرحباً بك، {user?.name ?? 'مدير المكتبة'}
        </h1>
        <p className="mt-1 text-sm text-text-muted">إليك ملخص نشاط المكتبة اليوم.</p>
      </div>

      <DashboardStatCards summary={summary} />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <DashboardTrendChart data={daily} />
        <DashboardPopularBooks items={popular} />
      </div>

      <DashboardRecentOrdersTable items={orders} />
    </div>
  )
}