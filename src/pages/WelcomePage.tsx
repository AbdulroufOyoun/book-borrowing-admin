import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

export function WelcomePage() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-bg">
      <div className="pointer-events-none absolute -right-16 top-10 size-56 rounded-full bg-primary/10 blur-2xl" />
      <div className="pointer-events-none absolute -left-10 bottom-32 size-48 rounded-full bg-accent/20 blur-2xl" />

      <div className="mx-auto flex w-full max-w-[var(--max-width-app)] flex-1 flex-col justify-between px-[var(--space-page-x)] py-10">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
            <BookOpen className="size-3.5" aria-hidden />
            Campus Library
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-text">
            Borrow books
            <br />
            <span className="text-primary">in minutes</span>
          </h1>
          <p className="mt-4 max-w-sm text-base text-text-muted">
            Discover titles, reserve copies, and track due dates — all from your phone.
          </p>
        </div>

        <div className="space-y-3">
          <Link
            to="/login"
            className="flex w-full items-center justify-center rounded-app-lg bg-primary px-5 py-3 text-base font-semibold text-white shadow-app-md transition hover:bg-primary-hover"
          >
            Get started
          </Link>
          <p className="text-center text-sm text-text-muted">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-primary hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}