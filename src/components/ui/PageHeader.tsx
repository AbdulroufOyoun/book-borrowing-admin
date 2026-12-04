import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type PageHeaderProps = {
  title: string
  subtitle?: string
  action?: ReactNode
  className?: string
}

export function PageHeader({ title, subtitle, action, className }: PageHeaderProps) {
  return (
    <header className={cn('mb-5 flex items-start justify-between gap-3', className)}>
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-text">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-text-muted">{subtitle}</p> : null}
      </div>
      {action}
    </header>
  )
}