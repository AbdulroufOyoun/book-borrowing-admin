import { BookOpen } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { TextField } from '../components/ui/TextField'
import { useAuth } from '../features/auth/AuthContext'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard'

  const [email, setEmail] = useState('admin@library.sy')
  const [password, setPassword] = useState('password')
  const [error, setError] = useState<string>()
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(undefined)
    setSubmitting(true)
    try {
      await login({ email, password })
      navigate(from, { replace: true })
    } catch {
      setError('تعذّر تسجيل الدخول. حاول مرة أخرى.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <section className="relative flex flex-col items-center justify-center bg-primary p-10 text-white lg:min-h-dvh">
        <div className="max-w-sm text-center">
          <div className="mx-auto mb-8 flex size-28 items-center justify-center rounded-app-xl bg-white/15 ring-1 ring-white/20">
            <BookOpen className="size-14" strokeWidth={1.25} aria-hidden />
          </div>
          <h2 className="text-3xl font-bold">المكتبة</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/90">
            إدارة مخزون الكتب وطلبات الاستعارة من مكان واحد.
          </p>
        </div>
        <p className="absolute bottom-6 text-xs text-white/60 lg:bottom-8">English</p>
      </section>

      <section className="flex items-center justify-center bg-bg p-6 sm:p-12">
        <div className="w-full max-w-md">
          <p className="text-sm font-semibold text-primary">Admin · تسجيل الدخول ولوحة التحكم</p>
          <h1 className="mt-2 text-2xl font-bold text-text">تسجيل دخول صاحب المكتبة</h1>
          <p className="mt-2 text-sm text-text-muted">أدخل بيانات حساب المدير للمتابعة.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <TextField
              label="رقم الجوال أو البريد الإلكتروني"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="كلمة المرور"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error ? <p className="text-sm text-danger">{error}</p> : null}
            <Button type="submit" fullWidth size="lg" disabled={submitting}>
              {submitting ? 'جاري الدخول…' : 'دخول'}
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}