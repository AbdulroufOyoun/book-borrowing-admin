import type {
  BookAvailability,
  BorrowStatus,
  OrderFulfillmentStatus,
  OrderPaymentStatus,
} from '../../api/types'
import { cn } from '../../lib/utils'

const availabilityLabel: Record<BookAvailability, string> = {
  available: 'متاح',
  borrowed: 'مُستعار',
  reserved: 'محجوز',
}

const availabilityStyle: Record<BookAvailability, string> = {
  available: 'bg-success/10 text-success',
  borrowed: 'bg-warning/15 text-warning',
  reserved: 'bg-accent/20 text-[#8a5f14]',
}

const borrowStyle: Record<BorrowStatus, string> = {
  active: 'bg-primary-soft text-primary',
  returned: 'bg-surface-muted text-text-muted',
  overdue: 'bg-danger/10 text-danger',
}

export function AvailabilityBadge({ status }: { status: BookAvailability }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
        availabilityStyle[status],
      )}
    >
      {availabilityLabel[status]}
    </span>
  )
}

const fulfillmentLabel: Record<OrderFulfillmentStatus, string> = {
  preparing: 'بانتظار التجهيز',
  sent: 'تم الإرسال',
  received: 'مستلمة',
}

const fulfillmentStyle: Record<OrderFulfillmentStatus, string> = {
  preparing: 'bg-amber-100 text-amber-800',
  sent: 'bg-sky-100 text-sky-800',
  received: 'bg-primary-soft text-primary',
}

const paymentLabel: Record<OrderPaymentStatus, string> = {
  paid: 'مفعّل',
  unpaid: 'غير مفعّل',
}

const paymentStyle: Record<OrderPaymentStatus, string> = {
  paid: 'bg-primary-soft text-primary',
  unpaid: 'bg-surface-muted text-text-muted',
}

export function FulfillmentStatusBadge({ status }: { status: OrderFulfillmentStatus }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        fulfillmentStyle[status],
      )}
    >
      {fulfillmentLabel[status]}
    </span>
  )
}

export function PaymentStatusBadge({ status }: { status: OrderPaymentStatus }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
        paymentStyle[status],
      )}
    >
      {paymentLabel[status]}
    </span>
  )
}

export function BorrowStatusBadge({ status }: { status: BorrowStatus }) {
  const label =
    status === 'active' ? 'نشط' : status === 'overdue' ? 'متأخر' : 'مُرتجع'
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
        borrowStyle[status],
      )}
    >
      {label}
    </span>
  )
}