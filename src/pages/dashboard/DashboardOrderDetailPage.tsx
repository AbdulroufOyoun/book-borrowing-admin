import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { booksService, ordersService } from '../../api/services'
import type { Book, Order } from '../../api/types'
import { Button } from '../../components/ui/Button'
import { FulfillmentStatusBadge, PaymentStatusBadge } from '../../components/ui/StatusBadge'
import { formatCurrencySyp, formatOrderNumber } from '../../lib/format'
import { formatDate } from '../../lib/utils'

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-2 last:border-0">
      <dt className="text-text-muted">{label}</dt>
      <dd className="font-medium text-text">{value}</dd>
    </div>
  )
}

export function DashboardOrderDetailPage() {
  const { orderNumber } = useParams()
  const num = Number(orderNumber)
  const [order, setOrder] = useState<Order | null>(null)
  const [books, setBooks] = useState<Map<string, Book>>(new Map())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>()

  useEffect(() => {
    if (!Number.isFinite(num)) {
      setError('رقم الطلب غير صالح')
      setLoading(false)
      return
    }
    let active = true
    Promise.all([ordersService.getByOrderNumber(num), booksService.list({ pageSize: 100 })])
      .then(([ord, list]) => {
        if (!active) return
        setOrder(ord)
        setBooks(new Map(list.items.map((b) => [b.id, b])))
      })
      .catch(() => {
        if (active) setError('لم يُعثر على الطلب')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [num])

  if (loading) return <p className="text-text-muted">جاري التحميل…</p>
  if (error || !order) return <p className="text-danger">{error ?? 'الطلب غير متاح'}</p>

  const total = order.items.reduce((sum, i) => sum + i.priceSyp * i.quantity, 0)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        to="/dashboard/orders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
      >
        <ArrowRight className="size-4" />
        العودة إلى الطلبيات
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
        <div>
          <h1 className="text-xl font-bold text-text">{formatOrderNumber(order.orderNumber)}</h1>
          <p className="mt-1 text-sm text-text-muted">{formatDate(order.createdAt)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <FulfillmentStatusBadge status={order.fulfillmentStatus} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
          <h2 className="font-semibold text-text">معلومات المستعير</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <DetailRow label="الاسم" value={order.borrowerName} />
            <DetailRow label="رقم الجوال" value={order.borrowerPhone} />
            <DetailRow label="موقع التوصيل" value={order.deliveryAddress} />
            <DetailRow label="طريقة الدفع" value={order.paymentMethod} />
          </dl>
          <p className="mt-4 rounded-app-lg bg-primary-soft px-3 py-2 text-xs text-primary">
            عند تغيير الحالة إلى «تم الإرسال» يتم خصم كميات الكتب من المخزون تلقائياً.
          </p>
        </section>

        <section className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
          <h2 className="font-semibold text-text">حالة الطلب</h2>
          <p className="mt-2 text-sm text-text-muted">حالة الدفع</p>
          <div className="mt-2">
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </section>
      </div>

      <section className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
        <div className="border-b border-border px-5 py-4">
          <h2 className="font-semibold text-text">الكتب المطلوبة ({order.items.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-start text-sm">
            <thead className="bg-surface-muted text-xs text-text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">الكتاب</th>
                <th className="px-5 py-3 font-semibold">الكمية</th>
                <th className="px-5 py-3 font-semibold">السعر</th>
                <th className="px-5 py-3 font-semibold">إرجاع بحلول</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, idx) => {
                const book = books.get(item.bookId)
                return (
                  <tr key={idx} className="border-t border-border">
                    <td className="px-5 py-3 font-medium text-text">
                      {book?.title ?? item.bookId}
                    </td>
                    <td className="px-5 py-3">{item.quantity.toLocaleString('ar')}</td>
                    <td className="px-5 py-3">{formatCurrencySyp(item.priceSyp)}</td>
                    <td className="px-5 py-3 text-text-muted">{formatDate(item.returnDueAt)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div className="border-t border-border px-5 py-4 text-end">
          <p className="text-sm text-text-muted">
            المجموع:{' '}
            <span className="text-lg font-bold text-text">{formatCurrencySyp(total)}</span>
          </p>
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="button" variant="secondary">
          حفظ التغييرات
        </Button>
      </div>
    </div>
  )
}