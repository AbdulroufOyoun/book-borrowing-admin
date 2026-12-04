import { Plus, Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { booksService } from '../../api/services'
import type { Book, Category } from '../../api/types'
import { Button } from '../../components/ui/Button'
import { BookCover } from '../../components/ui/BookCover'
import { AvailabilityBadge } from '../../components/ui/StatusBadge'
import { formatCurrencySyp } from '../../lib/format'

export function DashboardBooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    booksService.listCategories().then((cats) => {
      if (active) setCategories(cats)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    booksService
      .list({ pageSize: 50, query: query || undefined, categoryId: categoryId || undefined })
      .then((list) => {
        if (!active) return
        setBooks(list.items)
        setLoading(false)
      })
    return () => {
      active = false
    }
  }, [query, categoryId])

  const categoryName = useMemo(
    () => (id: string) => categories.find((c) => c.id === id)?.name ?? '—',
    [categories],
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-app-xl border border-border bg-surface p-4 shadow-app-sm sm:flex-row sm:flex-wrap sm:items-center">
        <label className="relative min-w-[12rem] flex-1">
          <Search
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم الكتاب أو المؤلف"
            className="w-full rounded-app-lg border border-border bg-bg py-2.5 pl-3 pr-9 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="rounded-app-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-primary sm:min-w-[10rem]"
        >
          <option value="">كل التصنيفات</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <Link to="/dashboard/books/new" className="sm:ms-auto">
          <Button className="w-full sm:w-auto">
            <Plus className="size-4" />
            إضافة كتاب
          </Button>
        </Link>
      </div>

      {loading ? (
        <p className="text-text-muted">جاري تحميل الكتب…</p>
      ) : (
        <div className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-start text-sm">
              <thead className="bg-surface-muted text-xs text-text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">الكتاب</th>
                  <th className="px-5 py-3 font-semibold">المؤلف</th>
                  <th className="px-5 py-3 font-semibold">التصنيف</th>
                  <th className="px-5 py-3 font-semibold">الكمية المتوفرة</th>
                  <th className="px-5 py-3 font-semibold">السعر</th>
                  <th className="px-5 py-3 font-semibold">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id} className="border-t border-border">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <BookCover
                          src={book.coverUrl}
                          title={book.title}
                          className="h-14 w-10 shrink-0 rounded-app-sm"
                        />
                        <p className="font-medium text-text">{book.title}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-text-muted">
                      {book.authors.map((a) => a.name).join('، ')}
                    </td>
                    <td className="px-5 py-3 text-text-muted">{categoryName(book.categoryId)}</td>
                    <td className="px-5 py-3 text-text">
                      {book.availableCopies.toLocaleString('ar')}
                    </td>
                    <td className="px-5 py-3 font-medium text-text">
                      {formatCurrencySyp(book.priceSyp)}
                    </td>
                    <td className="px-5 py-3">
                      <AvailabilityBadge status={book.availability} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}