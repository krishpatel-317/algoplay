export function PageContainer({
  as: Tag = 'div',
  className = '',
  children,
  ...props
}) {
  return (
    <Tag className={`page-container ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}
