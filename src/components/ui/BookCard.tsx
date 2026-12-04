import { Link } from 'react-router-dom'
import type { Book } from '../../api/types'
import { AvailabilityBadge } from './StatusBadge'
import { BookCover } from './BookCover'

type BookCardProps = {
  book: Book
  layout?: 'grid' | 'row'
}

export function BookCard({ book, layout = 'grid' }: BookCardProps) {
  const authorLine = book.authors.map((a) => a.name).join(', ')

  if (layout === 'row') {
    return (
      <Link
        to={`/books/${book.id}`}
        className="flex gap-3 rounded-app-lg border border-border bg-surface p-3 shadow-app-sm transition hover:shadow-app-md"
      >
        <BookCover src={book.coverUrl} title={book.title} className="h-24 w-16 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-semibold text-text line-clamp-2">{book.title}</h3>
            <AvailabilityBadge status={book.availability} />
          </div>
          <p className="text-sm text-text-muted">{authorLine}</p>
          <p className="mt-1 text-xs text-text-muted">
            ★ {book.rating.toFixed(1)} · {book.availableCopies} of {book.totalCopies} left
          </p>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/books/${book.id}`}
      className="flex flex-col overflow-hidden rounded-app-lg border border-border bg-surface shadow-app-sm transition hover:-translate-y-0.5 hover:shadow-app-md"
    >
      <BookCover src={book.coverUrl} title={book.title} className="aspect-[3/4] w-full" />
      <div className="flex flex-1 flex-col gap-1 p-3">
        <AvailabilityBadge status={book.availability} />
        <h3 className="font-semibold text-text line-clamp-2">{book.title}</h3>
        <p className="text-xs text-text-muted line-clamp-1">{authorLine}</p>
      </div>
    </Link>
  )
}