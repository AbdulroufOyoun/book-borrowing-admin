import { LogOut, Mail, UserCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../features/auth/AuthContext'

export function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/', { replace: true })
  }

  if (!user) return null

  return (
    <div>
      <PageHeader title="Profile" subtitle="Your library membership" />

      <div className="rounded-app-xl border border-border bg-surface p-5 shadow-app-md">
        <div className="flex items-center gap-4">
          <div
            className="flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary"
            aria-hidden
          >
            <UserCircle className="size-8" />
          </div>
          <div>
            <p className="text-lg font-semibold text-text">{user.name}</p>
            <p className="text-sm text-text-muted">Member ID {user.memberId}</p>
          </div>
        </div>

        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex items-center gap-3">
            <Mail className="size-4 text-text-muted" aria-hidden />
            <div>
              <dt className="text-text-muted">Email</dt>
              <dd className="font-medium text-text">{user.email}</dd>
            </div>
          </div>
        </dl>

        <Button variant="secondary" fullWidth className="mt-8" onClick={handleLogout}>
          <LogOut className="size-4" aria-hidden />
          Sign out
        </Button>
      </div>
    </div>
  )
}