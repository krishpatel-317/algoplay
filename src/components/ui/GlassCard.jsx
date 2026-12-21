export function GlassCard({
  as: Tag = 'div',
  interactive = false,
  className = '',
  children,
  ...props
}) {
  const interactiveClass = interactive ? 'glass-interactive' : ''

  return (
    <Tag
      className={`panel ${interactiveClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  )
}
