import type { ReactNode } from 'react'

type EmptyStateProps = {
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-app-xl border border-dashed border-border bg-surface/60 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-text">{title}</h2>
      {description ? <p className="mt-2 max-w-xs text-sm text-text-muted">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  )
}