import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { booksService, borrowsService } from '../api/services'
import type { Book } from '../api/types'
import { BookCover } from '../components/ui/BookCover'
import { Button } from '../components/ui/Button'
import { AvailabilityBadge } from '../components/ui/StatusBadge'
import { formatDate } from '../lib/utils'

export function BookDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState<string>()
  const [borrowing, setBorrowing] = useState(false)

  useEffect(() => {
    if (!id) return
    let active = true
    booksService.getById(id).then((b) => {
      if (active) setBook(b)
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [id])

  async function handleBorrow() {
    if (!book) return
    setBorrowing(true)
    setMessage(undefined)
    try {
      const record = await borrowsService.borrow(book.id)
      setMessage(`Borrowed until ${formatDate(record.dueAt)}`)
      const updated = await booksService.getById(book.id)
      setBook(updated)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Could not borrow')
    } finally {
      setBorrowing(false)
    }
  }

  if (loading) {
    return <p className="text-text-muted">Loading book…</p>
  }

  if (!book) {
    return (
      <div>
        <p className="text-danger">Book not found.</p>
        <Link to="/home" className="text-primary">
          Back home
        </Link>
      </div>
    )
  }

  const canBorrow = book.availableCopies > 0

  return (
    <div>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back
      </button>

      <article className="overflow-hidden rounded-app-xl border border-border bg-surface shadow-app-md">
        <BookCover src={book.coverUrl} title={book.title} className="aspect-[4/3] w-full" />
        <div className="space-y-3 p-5">
          <AvailabilityBadge status={book.availability} />
          <h1 className="font-display text-2xl font-bold text-text">{book.title}</h1>
          {book.subtitle ? <p className="text-text-muted">{book.subtitle}</p> : null}
          <p className="text-sm text-text-muted">
            {book.authors.map((a) => a.name).join(', ')} · {book.publishedYear} · {book.pages} pp.
          </p>
          <p className="text-sm leading-relaxed text-text">{book.description}</p>
          <p className="text-xs text-text-muted">
            ★ {book.rating.toFixed(1)} · {book.availableCopies} of {book.totalCopies} copies
            available
          </p>
          {message ? <p className="text-sm font-medium text-primary">{message}</p> : null}
          <Button fullWidth size="lg" disabled={!canBorrow || borrowing} onClick={handleBorrow}>
            {canBorrow ? (borrowing ? 'Borrowing…' : 'Borrow book') : 'Unavailable'}
          </Button>
        </div>
      </article>
    </div>
  )
}