import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { booksService, ordersService } from '../../api/services'
import type { Order, OrderFulfillmentStatus, OrderListParams } from '../../api/types'
import { Button } from '../../components/ui/Button'
import { FulfillmentStatusBadge, PaymentStatusBadge } from '../../components/ui/StatusBadge'
import { formatOrderNumber } from '../../lib/format'
import { formatDate } from '../../lib/utils'

type Row = Order & { primaryTitle: string }

const fulfillmentOptions: { value: OrderListParams['fulfillment']; label: string }[] = [
  { value: 'all', label: 'كل الحالات' },
  { value: 'preparing', label: 'بانتظار التجهيز' },
  { value: 'sent', label: 'تم الإرسال' },
  { value: 'received', label: 'مستلمة' },
]

export function DashboardOrdersPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [fulfillment, setFulfillment] = useState<OrderListParams['fulfillment']>('all')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const [orders, bookList] = await Promise.all([
      ordersService.list({ fulfillment }),
      booksService.list({ pageSize: 100 }),
    ])
    const map = new Map(bookList.items.map((b) => [b.id, b]))
    setRows(
      orders.map((order) => {
        const first = map.get(order.items[0]?.bookId ?? '')
        const primaryTitle =
          order.items.length > 1
            ? `${first?.title ?? 'كتاب'} +${order.items.length - 1}`
            : (first?.title ?? '—')
        return { ...order, primaryTitle }
      }),
    )
    setLoading(false)
  }, [fulfillment])

  useEffect(() => {
    load()
  }, [load])

  async function advanceStatus(order: Order) {
    const next: OrderFulfillmentStatus | null =
      order.fulfillmentStatus === 'preparing'
        ? 'sent'
        : order.fulfillmentStatus === 'sent'
          ? 'received'
          : null
    if (!next) return
    await ordersService.updateFulfillment(order.id, next)
    await load()
  }

  if (loading) return <p className="text-text-muted">جاري تحميل الطلبيات…</p>

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 rounded-app-xl border border-border bg-surface p-4 shadow-app-sm">
        {fulfillmentOptions.map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            onClick={() => setFulfillment(opt.value)}
            className={
              fulfillment === opt.value
                ? 'rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white'
                : 'rounded-full border border-border bg-bg px-4 py-2 text-xs font-medium text-text-muted hover:border-primary/30'
            }
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-start text-sm">
            <thead className="bg-surface-muted text-xs text-text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">رقم الطلب</th>
                <th className="px-5 py-3 font-semibold">المستعير</th>
                <th className="px-5 py-3 font-semibold">الكتاب</th>
                <th className="px-5 py-3 font-semibold">التاريخ</th>
                <th className="px-5 py-3 font-semibold">الحالة</th>
                <th className="px-5 py-3 font-semibold">الدفع</th>
                <th className="px-5 py-3 font-semibold">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-border">
                  <td className="px-5 py-3 font-medium">
                    <Link
                      className="text-primary hover:underline"
                      to={`/dashboard/orders/${row.orderNumber}`}
                    >
                      {formatOrderNumber(row.orderNumber)}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-text">{row.borrowerName}</td>
                  <td className="px-5 py-3 text-text-muted">{row.primaryTitle}</td>
                  <td className="px-5 py-3 text-text-muted">{formatDate(row.createdAt)}</td>
                  <td className="px-5 py-3">
                    <FulfillmentStatusBadge status={row.fulfillmentStatus} />
                  </td>
                  <td className="px-5 py-3">
                    <PaymentStatusBadge status={row.paymentStatus} />
                  </td>
                  <td className="px-5 py-3">
                    {row.fulfillmentStatus !== 'received' ? (
                      <Button size="sm" variant="secondary" onClick={() => advanceStatus(row)}>
                        تغيير الحالة
                      </Button>
                    ) : (
                      <span className="text-xs text-text-muted">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}