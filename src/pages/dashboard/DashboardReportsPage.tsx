import { FileDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { dashboardService } from '../../api/services'
import type { DashboardSummary } from '../../api/types'
import { OrderStatusDonut } from '../../components/dashboard/OrderStatusDonut'
import { Button } from '../../components/ui/Button'
import { formatCurrencySyp } from '../../lib/format'

const weeklyBorrows = [
  { label: 'الأسبوع 1', value: 82 },
  { label: 'الأسبوع 2', value: 64 },
  { label: 'الأسبوع 3', value: 91 },
  { label: 'الأسبوع 4', value: 105 },
]

const orderSlices = [
  { label: 'مستلمة', value: 59, color: '#006d44' },
  { label: 'تم الإرسال', value: 25, color: '#0ea5e9' },
  { label: 'بانتظار التجهيز', value: 13, color: '#f59e0b' },
  { label: 'غير مفعّل', value: 14, color: '#94a3b8' },
]

export function DashboardReportsPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    dashboardService.getSummary().then((data) => {
      setSummary(data)
      setLoading(false)
    })
  }, [])

  const maxWeek = Math.max(...weeklyBorrows.map((w) => w.value))

  if (loading || !summary) {
    return <p className="text-text-muted">جاري تحميل التقارير…</p>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 rounded-app-xl border border-border bg-surface p-4 shadow-app-sm sm:flex-row sm:items-center">
        <label className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-text-muted">من</span>
          <input
            type="date"
            defaultValue="2026-11-01"
            className="rounded-app-md border border-border bg-bg px-3 py-2"
          />
          <span className="text-text-muted">إلى</span>
          <input
            type="date"
            defaultValue="2026-11-30"
            className="rounded-app-md border border-border bg-bg px-3 py-2"
          />
        </label>
        <Button type="button" variant="secondary" className="sm:ms-auto">
          <FileDown className="size-4" />
          تصدير PDF
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="الإيرادات" value={formatCurrencySyp(summary.monthlyRevenueSyp)} />
        <Metric
          label="مدة الاستعارة المتوسطة"
          value={`${summary.averageLoanDays.toLocaleString('ar')} أيام`}
        />
        <Metric label="عدد الطلبيات" value={summary.ordersThisMonth.toLocaleString('ar')} />
        <Metric
          label="الكتب المستعارة"
          value={summary.activeBorrowedBooks.toLocaleString('ar')}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
          <h2 className="font-semibold text-text">تقرير 1: عدد الكتب المستعارة أسبوعياً</h2>
          <div className="mt-6 flex h-48 items-end justify-between gap-3">
            {weeklyBorrows.map((week) => (
              <div
                key={week.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div
                  className="w-full rounded-t-app-md bg-primary"
                  style={{ height: `${(week.value / maxWeek) * 100}%`, minHeight: 12 }}
                />
                <span className="text-xs text-text-muted">{week.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
          <h2 className="font-semibold text-text">تقرير 2: الطلبيات حسب الحالة</h2>
          <div className="mt-6">
            <OrderStatusDonut slices={orderSlices} />
          </div>
        </section>
      </div>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
      <p className="text-sm text-text-muted">{label}</p>
      <p className="mt-2 text-2xl font-bold text-primary">{value}</p>
    </article>
  )
}