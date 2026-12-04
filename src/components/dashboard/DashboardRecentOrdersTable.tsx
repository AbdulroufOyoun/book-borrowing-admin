import { Link } from 'react-router-dom'
import type { RecentOrderRow } from '../../api/types'
import { formatOrderNumber } from '../../lib/format'
import { formatDate } from '../../lib/utils'
import { FulfillmentStatusBadge } from '../ui/StatusBadge'

export function DashboardRecentOrdersTable({ items }: { items: RecentOrderRow[] }) {
  return (
    <div className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <h2 className="text-lg font-semibold text-text">آخر الطلبيات</h2>
          <p className="text-sm text-text-muted">أحدث نشاط الاستعارة</p>
        </div>
        <Link
          to="/dashboard/orders"
          className="text-sm font-semibold text-primary hover:text-primary-hover"
        >
          عرض الكل
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-start text-sm">
          <thead className="bg-surface-muted/80 text-xs text-text-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">رقم الطلب</th>
              <th className="px-5 py-3 font-semibold">الكتاب</th>
              <th className="px-5 py-3 font-semibold">المستعير</th>
              <th className="px-5 py-3 font-semibold">التاريخ</th>
              <th className="px-5 py-3 font-semibold">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-border hover:bg-bg/60">
                <td className="px-5 py-3 font-medium text-primary">
                  <Link to={`/dashboard/orders/${item.orderNumber}`}>
                    {formatOrderNumber(item.orderNumber)}
                  </Link>
                </td>
                <td className="px-5 py-3 text-text">{item.bookTitle}</td>
                <td className="px-5 py-3 text-text-muted">{item.borrowerName}</td>
                <td className="px-5 py-3 text-text-muted">{formatDate(item.createdAt)}</td>
                <td className="px-5 py-3">
                  <FulfillmentStatusBadge status={item.fulfillmentStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}