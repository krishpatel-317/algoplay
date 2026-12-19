export const DEFAULT_GLASS_FILTER = {
  scale: 28,
  blur: 2.5,
  tint: 0.28,
  baseFrequency: 0.012,
  turbulenceBlur: 3,
}

/**
 * Detects whether the browser can render CSS `backdrop-filter: url(#svg-filter)`.
 * Only desktop/Android Chromium supports it reliably; @supports gives false
 * positives in Safari and Firefox, so we check the user agent directly and
 * exclude all iOS browsers (which run WebKit under the hood).
 *
 * @returns {'refraction' | 'blur'}
 */
export function detectGlassMode(userAgent) {
  const ua =
    userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '')
  if (!ua) return 'blur'

  const isIOS = /iPhone|iPad|iPod/i.test(ua) || /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua)
  if (isIOS) return 'blur'

  const isChromium = /\b(Chrome|Chromium|Edg)\/\d+/i.test(ua)
  return isChromium ? 'refraction' : 'blur'
}
