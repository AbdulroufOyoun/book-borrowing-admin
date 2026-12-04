import { cn } from '../../lib/utils'

export function UserAvatar({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const initial = name.trim().charAt(0) || 'م'
  return (
    <span
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white',
        className,
      )}
      aria-hidden
    >
      {initial}
    </span>
  )
}