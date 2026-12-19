import { useMemo } from 'react'
import { detectGlassMode } from '../../utils/glassMode.js'

const INTENSITY_PRESETS = {
  soft: { tint: 0.22, blur: 2 },
  medium: { tint: 0.28, blur: 2.5 },
  strong: { tint: 0.35, blur: 4 },
}

/**
 * 4-layer liquid glass surface (navbar and playback dock ONLY):
 * 1) Filter layer  — backdrop-filter: url(#algoplay-glass) on Chromium, blur fallback elsewhere
 * 2) Tint layer    — translucent white tint (stronger in fallback mode for contrast)
 * 3) Shine layer   — inset top-left white highlight, faint bottom-right dark rim, 1px light border
 * 4) Content layer — crisp readable UI above the glass layers
 */
export function LiquidGlass({
  as: Tag = 'div',
  radius = '12px',
  intensity = 'medium',
  tintOverride,
  blurOverride,
  className = '',
  contentClassName = '',
  style,
  children,
  ...props
}) {
  const mode = useMemo(() => detectGlassMode(), [])
  const preset = INTENSITY_PRESETS[intensity] ?? INTENSITY_PRESETS.medium

  const baseTint = tintOverride ?? preset.tint
  const baseBlur = blurOverride ?? preset.blur

  // Slightly stronger tint in non-Chromium blur fallback to keep text legible
  const resolvedTint =
    mode === 'refraction' ? baseTint : Math.min(0.65, baseTint + 0.14)

  const filterValue =
    mode === 'refraction'
      ? `url(#algoplay-glass) blur(${baseBlur}px) saturate(145%)`
      : 'blur(14px) saturate(160%)'

  return (
    <Tag
      data-glass-mode={mode}
      className={`liquid-glass ${className}`.trim()}
      style={{ borderRadius: radius, ...style }}
      {...props}
    >
      {/* Layer 1: Filter (refraction on Chromium, frosted blur fallback elsewhere) */}
      <span
        aria-hidden="true"
        className="liquid-glass-filter"
        style={{
          backdropFilter: filterValue,
          WebkitBackdropFilter: filterValue,
        }}
      />

      {/* Layer 2: Tint */}
      <span
        aria-hidden="true"
        className="liquid-glass-tint"
        style={{
          backgroundColor: `rgba(255, 255, 255, ${resolvedTint})`,
        }}
      />

      {/* Layer 3: Shine (specular inset rim + 1px light border) */}
      <span aria-hidden="true" className="liquid-glass-shine" />

      {/* Layer 4: Readable content */}
      <div className={`liquid-glass-content ${contentClassName}`.trim()}>
        {children}
      </div>
    </Tag>
  )
}
