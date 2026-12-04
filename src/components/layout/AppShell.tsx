import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'

export function AppShell() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[var(--max-width-app)] bg-bg">
      <main className="px-[var(--space-page-x)] pb-24 pt-[var(--space-page-y)]">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}