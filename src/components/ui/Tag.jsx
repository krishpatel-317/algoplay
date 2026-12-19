const TONE_CLASSES = {
  cobalt: 'bg-cobalt-tint text-on-cobalt-tint border-cobalt-text/35',
  amber: 'bg-amber-tint text-amber-text border-amber-text/35',
  emerald: 'bg-emerald-tint text-on-emerald-tint border-emerald/35',
  rose: 'bg-rose-tint text-on-rose-tint border-rose/35',
  neutral: 'bg-white/85 text-ink border-control-border/60',
}

const SIZE_CLASSES = {
  sm: 'px-gutter-sm py-gutter-xs text-code-sm gap-1',
  md: 'px-gutter-md py-gutter-xs text-code-sm gap-1.5',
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
      className={`inline-flex items-center rounded-sm border font-code tabular-nums whitespace-nowrap ${toneClass} ${sizeClass} ${className}`.trim()}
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
