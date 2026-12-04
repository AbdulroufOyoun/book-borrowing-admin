import { useCallback, useEffect, useState } from 'react'
import { borrowsService } from '../../api/services'
import type { Book, BorrowRecord } from '../../api/types'
import { Button } from '../../components/ui/Button'
import { BorrowStatusBadge } from '../../components/ui/StatusBadge'
import { formatDate } from '../../lib/utils'

type Row = BorrowRecord & { book?: Book }

export function DashboardLoansPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const records = await borrowsService.listAll()
    const books = await borrowsService.getBooksForBorrows(records)
    const map = new Map(books.map((b) => [b.id, b]))
    setRows(records.map((r) => ({ ...r, book: map.get(r.bookId) })))
    setLoading(false)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function onReturn(id: string) {
    await borrowsService.returnBook(id)
    await load()
  }

  if (loading) return <p className="text-text-muted">Loading loans…</p>

  return (
    <div className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-surface-muted text-xs uppercase tracking-wide text-text-muted">
            <tr>
              <th className="px-5 py-3 font-semibold">Book</th>
              <th className="px-5 py-3 font-semibold">Borrowed</th>
              <th className="px-5 py-3 font-semibold">Due</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-t border-border">
                <td className="px-5 py-3 font-medium text-text">
                  {row.book?.title ?? row.bookId}
                </td>
                <td className="px-5 py-3 text-text-muted">{formatDate(row.borrowedAt)}</td>
                <td className="px-5 py-3 text-text-muted">{formatDate(row.dueAt)}</td>
                <td className="px-5 py-3">
                  <BorrowStatusBadge status={row.status} />
                </td>
                <td className="px-5 py-3">
                  {row.status === 'active' ? (
                    <Button size="sm" variant="secondary" onClick={() => onReturn(row.id)}>
                      Mark returned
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
  )
}