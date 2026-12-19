import { DEFAULT_GLASS_FILTER } from '../../utils/glassMode.js'

/**
 * Single hidden SVG mounted once at the app root.
 * Defines:
 * 1) #algoplay-glass — liquid refraction displacement filter (navbar & dock only)
 * 2) #algoplay-grad-* — subtle gradient strokes for IconTile glyphs
 */
export function GlassFilterDefs({
  scale = DEFAULT_GLASS_FILTER.scale,
  baseFrequency = DEFAULT_GLASS_FILTER.baseFrequency,
  turbulenceBlur = DEFAULT_GLASS_FILTER.turbulenceBlur,
}) {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <filter
          id="algoplay-glass"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          filterUnits="objectBoundingBox"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency={`${baseFrequency} ${baseFrequency}`}
            numOctaves="1"
            seed="5"
            result="noise"
          />
          <feGaussianBlur
            in="noise"
            stdDeviation={turbulenceBlur}
            result="softMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softMap"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Subtle gradient strokes for glass icon tiles */}
        <linearGradient id="algoplay-grad-cobalt" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="algoplay-grad-amber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="algoplay-grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="algoplay-grad-rose" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#881337" />
          <stop offset="100%" stopColor="#BE123C" />
        </linearGradient>
        <linearGradient id="algoplay-grad-ink" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>
    </svg>
  )
}
