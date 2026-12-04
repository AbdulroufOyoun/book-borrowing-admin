import { Upload } from 'lucide-react'
import { type FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { booksService } from '../../api/services'
import type { Category } from '../../api/types'
import { Button } from '../../components/ui/Button'
import { TextField } from '../../components/ui/TextField'

export function DashboardBookNewPage() {
  const navigate = useNavigate()
  const [categories, setCategories] = useState<Category[]>([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [priceSyp, setPriceSyp] = useState('')
  const [copies, setCopies] = useState('1')
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    booksService.listCategories().then(setCategories)
  }, [])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => navigate('/dashboard/books'), 600)
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-app-xl border-2 border-dashed border-border bg-surface p-6 text-center shadow-app-sm transition hover:border-primary/40">
          <Upload className="size-8 text-text-muted" />
          <span className="text-sm font-medium text-text">صورة الغلاف</span>
          <span className="text-xs text-text-muted">اسحب الصورة هنا أو انقر للرفع</span>
          <span className="text-xs text-text-muted">PNG, JPG حتى 2MB</span>
          <input type="file" accept="image/png,image/jpeg" className="sr-only" />
        </label>

        <div className="space-y-4 rounded-app-xl border border-border bg-surface p-5 shadow-app-sm">
          <h2 className="font-semibold text-text">معلومات الكتاب</h2>
          <TextField label="اسم الكتاب" required value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextField
            label="اسم المؤلف"
            required
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="مثال: باولو كويلو"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="السعر (ل.س)"
              type="number"
              min={0}
              required
              value={priceSyp}
              onChange={(e) => setPriceSyp(e.target.value)}
            />
            <TextField
              label="الكمية المتوفرة"
              type="number"
              min={1}
              required
              value={copies}
              onChange={(e) => setCopies(e.target.value)}
            />
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-text">التصنيف</span>
              <select
                required
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-app-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-primary"
              >
                <option value="">اختر التصنيف</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-text">وصف الكتاب</span>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="نبذة مختصرة عن محتوى الكتاب…"
              className="w-full resize-y rounded-app-lg border border-border bg-bg px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-3">
        <Link to="/dashboard/books">
          <Button type="button" variant="secondary">
            إلغاء
          </Button>
        </Link>
        <Button type="submit" disabled={saved}>
          {saved ? 'تم الحفظ…' : 'حفظ الكتاب'}
        </Button>
      </div>
    </form>
  )
}