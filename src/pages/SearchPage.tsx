import { useEffect, useState } from 'react'
import { booksService } from '../api/services'
import type { Book, Category } from '../api/types'
import { BookCard } from '../components/ui/BookCard'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchField } from '../components/ui/SearchField'
import { cn } from '../lib/utils'

export function SearchPage() {
  const [query, setQuery] = useState('')
  const [debounced, setDebounced] = useState('')
  const [results, setResults] = useState<Book[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [categoryId, setCategoryId] = useState<string>()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    booksService.listCategories().then(setCategories)
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(query), 300)
    return () => window.clearTimeout(id)
  }, [query])

  useEffect(() => {
    let active = true
    async function run() {
      setLoading(true)
      const data = debounced.trim()
        ? await booksService.search(debounced)
        : (await booksService.list({ pageSize: 20, categoryId })).items
      if (!active) return
      const filtered = categoryId ? data.filter((b) => b.categoryId === categoryId) : data
      setResults(filtered)
      setLoading(false)
    }
    run()
    return () => {
      active = false
    }
  }, [debounced, categoryId])

  return (
    <div>
      <PageHeader title="Search" subtitle="Find your next read" />
      <SearchField
        placeholder="Title or author"
        value={query}
        onValueChange={setQuery}
        autoFocus
        className="mb-4"
      />

      <div className="mb-4 flex flex-wrap gap-2">
        <FilterChip active={!categoryId} onClick={() => setCategoryId(undefined)} label="All" />
        {categories.map((c) => (
          <FilterChip
            key={c.id}
            active={categoryId === c.id}
            onClick={() => setCategoryId(c.id)}
            label={c.name}
          />
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-text-muted">Searching…</p>
      ) : results.length === 0 ? (
        <EmptyState
          title="No books found"
          description="Try another keyword or category."
        />
      ) : (
        <div className="space-y-3">
          {results.map((book) => (
            <BookCard key={book.id} book={book} layout="row" />
          ))}
        </div>
      )}
    </div>
  )
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full px-3 py-1.5 text-xs font-semibold transition',
        active ? 'bg-primary text-white' : 'border border-border bg-surface text-text-muted',
      )}
    >
      {label}
    </button>
  )
}
