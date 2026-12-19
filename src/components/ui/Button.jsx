const VARIANT_CLASSES = {
  primary: 'bg-cobalt text-white border border-cobalt',
  secondary: 'bg-white text-ink border border-control-border',
  ghost: 'bg-transparent text-ink border border-transparent hover:bg-white/60',
}

const SIZE_CLASSES = {
  sm: 'min-h-[40px] px-gutter-sm py-1.5 text-label-md rounded gap-1.5',
  md: 'min-h-[40px] px-gutter-md py-gutter-sm text-label-lg rounded gap-gutter-sm',
  lg: 'min-h-[44px] px-gutter-lg py-gutter-sm text-label-lg rounded gap-gutter-sm',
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
      className={`ui-lift inline-flex items-center justify-center font-label cursor-pointer focus-ring disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:active:transform-none ${variantClass} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {iconRight ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {iconRight}
        </span>
      ) : null}
    </button>
  )
}
