const VARIANT_CLASSES = {
  primary: 'bg-cobalt text-white border border-cobalt',
  secondary: 'bg-white text-ink border border-control-border',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-white/60',
}

const SIZE_CLASSES = {
  sm: 'w-10 h-10 rounded',
  md: 'w-10 h-10 rounded',
  lg: 'w-11 h-11 rounded',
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
      className={`ui-lift inline-flex items-center justify-center shrink-0 cursor-pointer focus-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:active:transform-none ${variantClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      <span className="inline-flex" aria-hidden="true">
        {children}
      </span>
    </button>
  )
}
