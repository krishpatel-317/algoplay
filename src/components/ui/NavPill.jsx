import { NavLink } from 'react-router-dom'

export function NavPill({
  to,
  active = false,
  icon,
  className = '',
  children,
  ...props
}) {
  const baseClass =
    'ui-lift inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded font-label text-label-md whitespace-nowrap'

  const getStateClass = (isActive) =>
    isActive
      ? 'bg-white text-cobalt-text border border-control-border shadow-sm'
      : 'text-ink border border-transparent hover:bg-white/60'

  const content = (
    <>
      {icon ? (
        <span className="inline-flex shrink-0" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </>
  )

  if (to) {
    return (
      <NavLink
        to={to}
        className={({ isActive }) =>
          `${baseClass} ${getStateClass(isActive)} ${className}`.trim()
        }
        {...props}
      >
        {content}
      </NavLink>
    )
  }

  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      className={`${baseClass} cursor-pointer ${getStateClass(active)} ${className}`.trim()}
      {...props}
    >
      {content}
    </button>
  )
}
