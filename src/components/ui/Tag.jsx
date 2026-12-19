const TONE_CLASSES = {
  cobalt: 'bg-cobalt-tint text-on-cobalt-tint border-cobalt-text/30',
  amber: 'bg-amber-tint text-amber-text border-amber-text/30',
  emerald: 'bg-emerald-tint text-on-emerald-tint border-emerald/30',
  rose: 'bg-rose-tint text-on-rose-tint border-rose/30',
  neutral: 'bg-white text-ink border-control-border',
}

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-code-sm gap-1',
  md: 'px-2.5 py-1 text-code-sm gap-1.5',
}

export function Tag({
  tone = 'neutral',
  size = 'sm',
  icon,
  className = '',
  children,
  ...props
}) {
  const toneClass = TONE_CLASSES[tone] ?? TONE_CLASSES.neutral
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.sm

  return (
    <span
      className={`inline-flex items-center rounded border font-code tabular-nums whitespace-nowrap ${toneClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  )
}
