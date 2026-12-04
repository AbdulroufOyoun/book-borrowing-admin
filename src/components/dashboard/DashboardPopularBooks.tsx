import type { PopularBookStat } from '../../api/types'

export function DashboardPopularBooks({ items }: { items: PopularBookStat[] }) {
  const max = Math.max(...items.map((i) => i.borrowCount), 1)

  return (
    <section className="flex h-full flex-col rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
      <p className="text-base font-semibold text-text">الأكثر استعارة</p>
      <p className="text-sm text-text-muted">آخر ٧ أيام</p>
      <ul className="mt-5 flex-1 space-y-4">
        {items.map((book, index) => (
          <li key={book.bookId}>
            <div className="mb-1 flex items-center justify-between gap-2 text-sm">
              <span className="font-medium text-text">
                <span className="ms-1 text-text-muted">{(index + 1).toLocaleString('ar')}.</span>
                {book.title}
              </span>
              <span className="shrink-0 text-text-muted">
                {book.borrowCount.toLocaleString('ar')}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(book.borrowCount / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}