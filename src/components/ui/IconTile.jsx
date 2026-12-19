import { cloneElement, isValidElement } from 'react'

const TONE_CLASSES = {
  cobalt: 'icon-tile-cobalt',
  amber: 'icon-tile-amber',
  emerald: 'icon-tile-emerald',
  rose: 'icon-tile-rose',
  ink: 'icon-tile-ink',
}

export function IconTile({
  tone = 'cobalt',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const toneClass = TONE_CLASSES[tone] ?? TONE_CLASSES.ink
  const sizeClass =
    size === 'xs'
      ? 'icon-tile-xs'
      : size === 'sm'
        ? 'icon-tile-sm'
        : ''
  const defaultIconSize = size === 'xs' ? 14 : size === 'sm' ? 16 : 20

  const icon = isValidElement(children)
    ? cloneElement(children, {
        size: children.props.size ?? defaultIconSize,
        strokeWidth: children.props.strokeWidth ?? 1.75,
        'aria-hidden': 'true',
      })
    : children

  return (
    <span
      className={`icon-tile ${sizeClass} ${toneClass} ${className}`.trim()}
      {...props}
    >
      {icon}
    </span>
  )
}
