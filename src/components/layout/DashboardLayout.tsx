import { Bell, Globe, LogOut, Menu, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { dashboardNavItems, resolveDashboardMeta } from '../../app/dashboard-nav'
import { useAuth } from '../../features/auth/AuthContext'
import { cn } from '../../lib/utils'
import { UserAvatar } from '../ui/UserAvatar'

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav
      className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2 py-3"
      aria-label="القائمة الرئيسية"
    >
      {dashboardNavItems.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            title={item.label}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-app-lg px-3 py-3 text-sm font-medium transition lg:justify-center lg:px-2',
                isActive
                  ? 'bg-[var(--color-sidebar-active)] text-white'
                  : 'text-white/85 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            <span className="lg:hidden">{item.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}

export function DashboardLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const pageMeta = useMemo(
    () => resolveDashboardMeta(location.pathname),
    [location.pathname],
  )

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-dvh bg-bg lg:grid lg:grid-cols-[var(--sidebar-width)_1fr]">
      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          aria-label="إغلاق القائمة"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex h-dvh max-h-dvh w-60 flex-col overflow-hidden bg-[var(--color-sidebar)] shadow-app-lg transition-transform',
          'lg:sticky lg:top-0 lg:z-40 lg:w-[var(--sidebar-width)] lg:translate-x-0 lg:self-start',
          mobileOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0',
        )}
      >
        <div className="border-b border-white/15 px-3 py-5 text-center lg:py-6">
          <p className="text-lg font-bold text-white lg:text-xl">المكتبة</p>
          <p className="mt-0.5 hidden text-xs text-white/70 lg:block">لوحة</p>
        </div>

        <SidebarNav onNavigate={() => setMobileOpen(false)} />

        <div className="mt-auto shrink-0 space-y-1 border-t border-white/15 bg-[var(--color-sidebar)] p-2">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-app-lg px-2 py-2.5 text-xs font-medium text-white/85 hover:bg-white/10"
            title="English"
            aria-label="English"
          >
            <Globe className="size-4 shrink-0" />
            <span className="lg:hidden">English</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-app-lg px-2 py-2.5 text-xs font-medium text-white/90 hover:bg-white/10"
            title="تسجيل الخروج"
            aria-label="تسجيل الخروج"
          >
            <LogOut className="size-4 shrink-0" />
            <span className="lg:hidden">تسجيل الخروج</span>
          </button>
        </div>

        <button
          type="button"
          className="absolute left-3 top-3 rounded-app-md p-1 text-white/80 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-label="إغلاق"
        >
          <X className="size-5" />
        </button>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-surface/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-app-md border border-border bg-surface lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="فتح القائمة"
            >
              <Menu className="size-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-text">{pageMeta.title}</h2>
              <p className="truncate text-xs text-text-muted sm:text-sm">{pageMeta.subtitle}</p>
            </div>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-muted"
              aria-label="الإشعارات"
            >
              <Bell className="size-4" />
            </button>
            <UserAvatar name={user?.name ?? 'مدير المكتبة'} />
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-sm font-semibold text-text">{user?.name}</p>
              <p className="truncate text-xs text-text-muted">{user?.email}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}