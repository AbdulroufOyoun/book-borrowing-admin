type Slice = { label: string; value: number; color: string }

export function OrderStatusDonut({ slices }: { slices: Slice[] }) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1
  let angle = 0
  const gradientParts = slices.map((slice) => {
    const portion = (slice.value / total) * 360
    const start = angle
    angle += portion
    return `${slice.color} ${start}deg ${angle}deg`
  })

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <div
        className="relative size-40 shrink-0 rounded-full"
        style={{ background: `conic-gradient(${gradientParts.join(', ')})` }}
      >
        <div className="absolute inset-5 flex items-center justify-center rounded-full bg-surface text-center">
          <div>
            <p className="text-2xl font-bold text-text">{total.toLocaleString('ar')}</p>
            <p className="text-xs text-text-muted">طلب</p>
          </div>
        </div>
      </div>
      <ul className="space-y-2 text-sm">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center gap-2">
            <span className="size-3 rounded-full" style={{ background: slice.color }} />
            <span className="text-text">{slice.label}</span>
            <span className="text-text-muted">
              {slice.value.toLocaleString('ar')} ·{' '}
              {Math.round((slice.value / total) * 100).toLocaleString('ar')}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}