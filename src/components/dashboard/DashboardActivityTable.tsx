import type { DashboardActivityItem, DashboardActivityType } from '../../api/types'
import { cn, formatDate } from '../../lib/utils'

const typeLabel: Record<DashboardActivityType, string> = {
  borrow: 'استعارة',
  return: 'إرجاع',
  reserve: 'حجز',
  overdue: 'متأخر',
}

const typeStyle: Record<DashboardActivityType, string> = {
  borrow: 'bg-primary-soft text-primary',
  return: 'bg-success/10 text-success',
  reserve: 'bg-accent/20 text-[#8a5f14]',
  overdue: 'bg-danger/10 text-danger',
}

export function DashboardActivityTable({ items }: { items: DashboardActivityItem[] }) {
  return (
    <div className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
      <div className="border-b border-border px-5 py-4">
        <h2 className="text-lg font-semibold text-text">آخر النشاط</h2>
        <p className="text-sm text-text-muted">استعارات وإرجاعات وتنبيهات</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-start text-sm">
          <thead className="bg-surface-muted/60 text-xs text-text-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">الحدث</th>
              <th className="px-5 py-3 font-semibold">الكتاب</th>
              <th className="px-5 py-3 font-semibold">العضو</th>
              <th className="px-5 py-3 font-semibold">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-border">
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      typeStyle[item.type],
                    )}
                  >
                    {typeLabel[item.type]}
                  </span>
                </td>
                <td className="px-5 py-3 font-medium text-text">{item.bookTitle}</td>
                <td className="px-5 py-3 text-text-muted">
                  {item.memberName}
                  <span className="block text-xs">{item.memberId}</span>
                </td>
                <td className="px-5 py-3 text-text-muted">{formatDate(item.occurredAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}