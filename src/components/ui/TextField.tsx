import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function TextField({ label, error, className, id, ...props }: TextFieldProps) {
  const inputId = id ?? props.name
  return (
    <label className="flex w-full flex-col gap-1.5 text-sm">
      <span className="font-medium text-text">{label}</span>
      <input
        id={inputId}
        className={cn(
          'rounded-app-md border border-border bg-surface px-3.5 py-2.5 text-text outline-none transition-shadow',
          'placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20',
          error && 'border-danger focus:border-danger focus:ring-danger/20',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  )
}