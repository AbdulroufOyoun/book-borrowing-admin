import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

export function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg text-text-muted">
        Loading…
      </div>
    )
  }

  if (!user) {
    const from = location.pathname === '/' ? '/dashboard' : location.pathname
    return <Navigate to="/login" replace state={{ from }} />
  }

  return <Outlet />
}