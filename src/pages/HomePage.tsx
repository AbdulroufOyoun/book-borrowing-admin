import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { booksService } from '../api/services'
import type { Book, Category } from '../api/types'
import { BookCard } from '../components/ui/BookCard'
import { PageHeader } from '../components/ui/PageHeader'
import { SearchField } from '../components/ui/SearchField'
import { useAuth } from '../features/auth/AuthContext'
import { cn } from '../lib/utils'

export function HomePage() {
  const { user } = useAuth()
  const [featured, setFeatured] = useState<Book[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [recent, setRecent] = useState<Book[]>([])
  const [activeCategory, setActiveCategory] = useState<string>()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const [feat, cats, list] = await Promise.all([
        booksService.getFeatured(),
        booksService.listCategories(),
        booksService.list({ pageSize: 6, categoryId: activeCategory }),
      ])
      if (!active) return
      setFeatured(feat)
      setCategories(cats)
      setRecent(list.items)
      setLoading(false)
    }
    load()
    return () => {
      active = false
    }
  }, [activeCategory])

  const firstName = user?.name.split(' ')[0] ?? 'Reader'

  return (
    <div>
      <PageHeader
        title={`Hi, ${firstName}`}
        subtitle="What would you like to read today?"
      />

      <Link to="/search" className="mb-6 block">
        <SearchField placeholder="Search books or authors" readOnly className="cursor-pointer" />
      </Link>

      <section className="mb-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-text-muted">
          Categories
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveCategory(undefined)}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition',
              !activeCategory
                ? 'bg-primary text-white'
                : 'border border-border bg-surface text-text-muted',
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition',
                activeCategory === cat.id
                  ? 'bg-primary text-white'
                  : 'border border-border bg-surface text-text-muted',
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold text-text">Featured</h2>
        {loading ? (
          <p className="text-sm text-text-muted">Loading…</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {featured.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-text">Browse</h2>
        <div className="space-y-3">
          {recent.map((book) => (
            <BookCard key={book.id} book={book} layout="row" />
          ))}
        </div>
      </section>
    </div>
  )
}