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
    'motion-safe-ui inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-md whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-state-change ease-state-change hover:-translate-y-0.5 active:scale-[0.98] focus-ring'

  const getStateClass = (isActive) =>
    isActive
      ? 'bg-white text-cobalt-text border border-control-border shadow-sm'
      : 'text-ink/85 border border-transparent hover:text-ink hover:bg-white/70'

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
