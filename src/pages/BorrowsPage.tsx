import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { borrowsService } from '../api/services'
import type { Book, BorrowRecord } from '../api/types'
import { BookCover } from '../components/ui/BookCover'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { BorrowStatusBadge } from '../components/ui/StatusBadge'
import { formatDate } from '../lib/utils'

type Row = BorrowRecord & { book?: Book }

export function BorrowsPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const records = await borrowsService.listMine()
    const books = await borrowsService.getBooksForBorrows(records)
    const byId = new Map(books.map((b) => [b.id, b]))
    setRows(records.map((r) => ({ ...r, book: byId.get(r.bookId) })))
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function onReturn(id: string) {
    await borrowsService.returnBook(id)
    await load()
  }

  async function onRenew(id: string) {
    await borrowsService.renew(id)
    await load()
  }

  const active = rows.filter((r) => r.status === 'active' || r.status === 'overdue')
  const history = rows.filter((r) => r.status === 'returned')

  return (
    <div>
      <PageHeader title="My books" subtitle="Loans and history" />

      {loading ? (
        <p className="text-sm text-text-muted">Loading…</p>
      ) : rows.length === 0 ? (
        <EmptyState
          title="No loans yet"
          description="Browse the catalog and borrow your first book."
          action={
            <Link to="/search" className="text-sm font-semibold text-primary hover:underline">
              Search books
            </Link>
          }
        />
      ) : (
        <>
          <section className="mb-8">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">
              Active
            </h2>
            <div className="space-y-3">
              {active.length === 0 ? (
                <p className="text-sm text-text-muted">No active loans.</p>
              ) : (
                active.map((row) => (
                  <BorrowRow key={row.id} row={row} onReturn={onReturn} onRenew={onRenew} />
                ))
              )}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">
              History
            </h2>
            <div className="space-y-3">
              {history.map((row) => (
                <BorrowRow key={row.id} row={row} onReturn={onReturn} onRenew={onRenew} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function BorrowRow({
  row,
  onReturn,
  onRenew,
}: {
  row: Row
  onReturn: (id: string) => void
  onRenew: (id: string) => void
}) {
  const book = row.book
  return (
    <div className="flex gap-3 rounded-app-lg border border-border bg-surface p-3 shadow-app-sm">
      {book ? (
        <Link to={`/books/${book.id}`}>
          <BookCover src={book.coverUrl} title={book.title} className="h-24 w-16 shrink-0" />
        </Link>
      ) : null}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-semibold text-text">{book?.title ?? 'Unknown book'}</h3>
          <BorrowStatusBadge status={row.status} />
        </div>
        <p className="text-xs text-text-muted">
          Due {formatDate(row.dueAt)}
          {row.returnedAt ? ` · Returned ${formatDate(row.returnedAt)}` : ''}
        </p>
        {row.status === 'active' ? (
          <div className="mt-2 flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => onRenew(row.id)}>
              Renew
            </Button>
            <Button size="sm" variant="ghost" onClick={() => onReturn(row.id)}>
              Return
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  )
}