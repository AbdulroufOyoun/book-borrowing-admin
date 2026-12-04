import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

export function RootRedirect() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-bg text-text-muted">
        Loading…
      </div>
    )
  }

  return <Navigate to={user ? '/dashboard' : '/login'} replace />
}