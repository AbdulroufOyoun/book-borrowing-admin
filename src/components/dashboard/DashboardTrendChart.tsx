import type { DailyBorrowStat } from '../../api/types'

export function DashboardTrendChart({ data }: { data: DailyBorrowStat[] }) {
  const max = Math.max(...data.map((w) => w.value), 1)

  return (
    <section className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
      <p className="text-base font-semibold text-text">الكتب المستعارة يومياً</p>
      <p className="text-sm text-text-muted">آخر ٧ أيام</p>
      <div className="mt-6 flex h-44 items-end justify-between gap-1 sm:gap-2">
        {data.map((day) => (
          <div
            key={day.label}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <span className="text-xs font-medium text-text-muted">{day.value}</span>
            <div
              className="w-full max-w-10 rounded-t-app-md bg-primary transition hover:bg-primary-hover"
              style={{ height: `${Math.max(10, (day.value / max) * 100)}%` }}
            />
            <span className="text-center text-[10px] text-text-muted sm:text-xs">{day.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}