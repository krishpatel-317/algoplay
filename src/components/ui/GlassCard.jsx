export function GlassCard({
  as: Tag = 'div',
  variant = 'default',
  interactive = false,
  radius = 'lg',
  className = '',
  children,
  ...props
}) {
  const variantClass =
    variant === 'strong'
      ? 'glass-strong'
      : variant === 'soft'
        ? 'glass-soft'
        : 'glass'

  const radiusClass = radius === 'xl' ? 'rounded-xl' : 'rounded-lg'
  const interactiveClass = interactive ? 'glass-interactive' : ''

  return (
    <Tag
      className={`${variantClass} ${radiusClass} ${interactiveClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}
