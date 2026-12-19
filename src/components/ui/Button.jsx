const VARIANT_CLASSES = {
  primary:
    'bg-cobalt text-white border border-cobalt hover:bg-cobalt-text hover:border-cobalt-text shadow-sm',
  secondary:
    'bg-white/85 text-ink border border-control-border hover:bg-white shadow-sm',
  ghost:
    'bg-transparent text-ink border border-transparent hover:bg-white/65 hover:border-control-border/50',
}

const SIZE_CLASSES = {
  sm: 'px-gutter-sm py-gutter-xs text-label-md rounded-sm gap-gutter-xs',
  md: 'px-gutter-md py-gutter-sm text-label-lg rounded gap-gutter-sm',
  lg: 'px-gutter-lg py-gutter-sm text-label-lg rounded-md gap-gutter-sm',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  icon,
  iconRight,
  className = '',
  disabled = false,
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  return (
    <button
      type={type}
      disabled={disabled}
      className={`motion-safe-ui inline-flex items-center justify-center font-label cursor-pointer transition-[background-color,border-color,color,transform,box-shadow] duration-state-change ease-state-change hover:-translate-y-0.5 active:scale-[0.98] focus-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 ${variantClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {icon ? <span className="inline-flex shrink-0" aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {iconRight ? (
        <span className="inline-flex shrink-0" aria-hidden="true">{iconRight}</span>
      ) : null}
    </button>
  )
}
