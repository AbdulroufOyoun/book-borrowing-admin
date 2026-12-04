import { BookOpen } from 'lucide-react'
import { cn } from '../../lib/utils'

type BookCoverProps = {
  src?: string
  title: string
  className?: string
}

export function BookCover({ src, title, className }: BookCoverProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-app-md bg-surface-muted shadow-app-sm',
        className,
      )}
    >
      {src ? (
        <img src={src} alt="" className="size-full object-cover" loading="lazy" />
      ) : (
        <div className="flex size-full items-center justify-center text-text-muted">
          <BookOpen className="size-8" aria-hidden />
        </div>
      )}
      <span className="sr-only">{title}</span>
    </div>
  )
}