const VARIANT_CLASSES = {
  primary:
    'bg-cobalt text-white border border-cobalt hover:bg-cobalt-text hover:border-cobalt-text shadow-sm',
  secondary:
    'bg-white/85 text-ink border border-control-border hover:bg-white shadow-sm',
  ghost:
    'bg-transparent text-ink border border-transparent hover:bg-white/70 hover:border-control-border/50',
}

const SIZE_CLASSES = {
  sm: 'w-8 h-8 rounded-sm',
  md: 'w-9 h-9 rounded',
  lg: 'w-11 h-11 rounded-md',
}

export function IconButton({
  label,
  variant = 'secondary',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.secondary
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md

  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      disabled={disabled}
      className={`motion-safe-ui inline-flex items-center justify-center shrink-0 cursor-pointer transition-[background-color,border-color,color,transform,box-shadow] duration-state-change ease-state-change hover:-translate-y-0.5 active:scale-[0.98] focus-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 ${variantClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      <span className="inline-flex" aria-hidden="true">
        {children}
      </span>
    </button>
  )
}
