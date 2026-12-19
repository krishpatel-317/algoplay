import { cloneElement, isValidElement } from 'react'

const TONE_CLASSES = {
  cobalt: 'icon-tile-cobalt',
  amber: 'icon-tile-amber',
  emerald: 'icon-tile-emerald',
  rose: 'icon-tile-rose',
  ink: 'icon-tile-ink',
}

const GRADIENT_IDS = {
  cobalt: 'url(#algoplay-grad-cobalt)',
  amber: 'url(#algoplay-grad-amber)',
  emerald: 'url(#algoplay-grad-emerald)',
  rose: 'url(#algoplay-grad-rose)',
  ink: 'url(#algoplay-grad-ink)',
}

export function IconTile({
  tone = 'cobalt',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const toneClass = TONE_CLASSES[tone] ?? TONE_CLASSES.ink
  const strokeUrl = GRADIENT_IDS[tone] ?? GRADIENT_IDS.ink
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
        stroke: children.props.stroke ?? strokeUrl,
        'aria-hidden': 'true',
      })
    : children

  return (
    <span
      className={`icon-tile ${sizeClass} ${toneClass} ${className}`.trim()}
      {...props}
    >
      <span className="relative z-10 inline-flex">{icon}</span>
    </span>
  )
}
