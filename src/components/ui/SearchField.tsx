import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  onValueChange?: (value: string) => void
}

export function SearchField({ className, onValueChange, onChange, ...props }: SearchFieldProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-app-lg border border-border bg-surface px-3 py-2.5 shadow-app-sm',
        className,
      )}
    >
      <Search className="size-4 shrink-0 text-text-muted" aria-hidden />
      <input
        type="search"
        className="min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
        onChange={(e) => {
          onChange?.(e)
          onValueChange?.(e.target.value)
        }}
        {...props}
      />
    </div>
  )
}