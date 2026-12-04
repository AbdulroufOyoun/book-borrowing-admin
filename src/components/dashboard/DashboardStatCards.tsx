import { BookCopy, BookMarked, Coins, Package } from 'lucide-react'
import type { DashboardSummary } from '../../api/types'
import { formatCurrencySyp } from '../../lib/format'
import { cn } from '../../lib/utils'

type StatCard = {
  label: string
  display: string
  hint?: string
  icon: typeof BookCopy
  tone: 'primary' | 'warning' | 'success' | 'neutral'
}

const toneClass: Record<StatCard['tone'], string> = {
  primary: 'bg-primary-soft text-primary',
  warning: 'bg-amber-100 text-amber-800',
  success: 'bg-emerald-100 text-emerald-800',
  neutral: 'bg-surface-muted text-text-muted',
}

export function DashboardStatCards({ summary }: { summary: DashboardSummary }) {
  const cards: StatCard[] = [
    {
      label: 'إيرادات الشهر',
      display: formatCurrencySyp(summary.monthlyRevenueSyp),
      icon: Coins,
      tone: 'primary',
    },
    {
      label: 'كتب مستعارة حالياً',
      display: summary.activeBorrowedBooks.toLocaleString('ar'),
      icon: BookMarked,
      tone: 'success',
    },
    {
      label: 'طلبيات جديدة',
      display: summary.newOrdersCount.toLocaleString('ar'),
      icon: Package,
      tone: 'warning',
    },
    {
      label: 'إجمالي الكتب',
      display: summary.totalBooks.toLocaleString('ar'),
      icon: BookCopy,
      tone: 'neutral',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <article
            key={card.label}
            className="rounded-app-xl border border-border bg-surface p-5 shadow-app-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-text-muted">{card.label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-text sm:text-3xl">
                  {card.display}
                </p>
                {card.hint ? <p className="mt-1 text-xs text-text-muted">{card.hint}</p> : null}
              </div>
              <span
                className={cn(
                  'flex size-11 items-center justify-center rounded-app-lg',
                  toneClass[card.tone],
                )}
              >
                <Icon className="size-5" aria-hidden />
              </span>
            </div>
          </article>
        )
      })}
    </div>
  )
}