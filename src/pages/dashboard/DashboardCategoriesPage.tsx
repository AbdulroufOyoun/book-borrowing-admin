import { BookOpen, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { booksService } from '../../api/services'
import type { Category } from '../../api/types'
import { Button } from '../../components/ui/Button'

export function DashboardCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    booksService.listCategories().then((cats) => {
      setCategories(cats)
      setLoading(false)
    })
  }, [])

  if (loading) return <p className="text-text-muted">جاري تحميل التصنيفات…</p>

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button type="button">
          <Plus className="size-4" />
          إضافة تصنيف
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((cat) => (
          <article
            key={cat.id}
            className="flex items-center gap-4 rounded-app-xl border border-border bg-surface p-5 shadow-app-sm transition hover:border-primary/30"
          >
            <span className="flex size-12 items-center justify-center rounded-app-lg bg-primary-soft text-primary">
              <BookOpen className="size-6" aria-hidden />
            </span>
            <div>
              <h3 className="font-semibold text-text">{cat.name}</h3>
              <p className="text-sm text-text-muted">
                {(cat.bookCount ?? 0).toLocaleString('ar')} كتاب
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}