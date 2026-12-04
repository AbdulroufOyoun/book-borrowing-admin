import { BookMarked, Home, Search, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../../lib/utils'

const items = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/borrows', label: 'My Books', icon: BookMarked },
  { to: '/profile', label: 'Profile', icon: User },
] as const

export function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur"
      aria-label="Main"
    >
      <div className="mx-auto flex max-w-[var(--max-width-app)] justify-around px-2 py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex min-w-[4.5rem] flex-col items-center gap-0.5 rounded-app-md px-2 py-1.5 text-xs font-medium transition-colors',
                isActive ? 'text-primary' : 'text-text-muted hover:text-text',
              )
            }
          >
            <Icon className="size-5" aria-hidden />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}