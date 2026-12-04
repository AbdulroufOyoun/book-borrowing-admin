import type { DashboardSummary } from '../../api/types'

export function DashboardOverviewPanel({ summary }: { summary: DashboardSummary }) {
  const utilization =
    summary.totalBooks === 0
      ? 0
      : Math.round((summary.activeLoans / Math.max(summary.totalBooks, 1)) * 100)

  return (
    <aside className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
      <h2 className="text-lg font-semibold text-text">ملخص اليوم</h2>
      <p className="mt-1 text-sm text-text-muted">نظرة سريعة على الدوران</p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs font-semibold text-text-muted">النسخ على الرفوف</dt>
          <dd className="mt-1 text-2xl font-bold text-text">
            {summary.availableCopies.toLocaleString('ar')}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-text-muted">نسبة الاستعارة</dt>
          <dd className="mt-1 text-2xl font-bold text-primary">
            {utilization.toLocaleString('ar')}%
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold text-text-muted">حجوزات معلقة</dt>
          <dd className="mt-1 text-2xl font-bold text-text">
            {summary.reservationsPending.toLocaleString('ar')}
          </dd>
        </div>
      </dl>
    </aside>
  )
}