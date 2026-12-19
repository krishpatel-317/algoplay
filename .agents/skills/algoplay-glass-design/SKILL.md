---
name: algoplay-glass-design
description: Visual design system for AlgoPlay: cream paper, ink linework and frosted glass used sparingly, with strict performance rules. Use whenever styling any page, component, navbar, panel, icon or visualizer.
---
# AlgoPlay glass design (performance first)
Direction: a lab notebook meets a frosted instrument panel. Cream paper, ink linework, glass only where it earns its place. It must not look like a generic SaaS template.
Palette: base cream #F6F3EC (neutral-warm, NOT yellow), ink #0F172A, muted text #475569 (never lighter), cobalt #2563EB (#1D4ED8 for small text), amber fill #D97706 (#92400E for text), emerald #047857, rose #BE123C. Node fill is white with a 2px ink border.
Fonts: headings in a characterful serif or display face (Instrument Serif or Fraunces, whichever installs), body in Instrument Sans, code in JetBrains Mono. Never use Inter, Roboto, Space Grotesk, Geist or system fonts as a main font.
Glass budget: real backdrop-filter ONLY on (1) the sticky navbar, (2) the playback dock, (3) modal overlays. At most 3 at once. Use blur 14-18px with saturate(140%). Never put backdrop-filter on cards, tiles, chips, list items or anything inside a list.
Fake glass for everything else (no blur, no cost): panels use linear-gradient(135deg, rgba(255,255,255,0.82), rgba(255,255,255,0.58)), a 1px border rgba(255,255,255,0.8) plus an outer hairline rgba(15,23,42,0.08), an inset top highlight and a soft shadow (blur no more than 32px).
Glass icon tiles: 40px tile, radius 12px, white gradient (0.9 to 0.55), inset top highlight, 1px light border, a small shadow tinted with the icon's semantic color at 20%, Lucide icon stroke 1.75 in a deep tone. No backdrop-filter on tiles.
Background: one fixed element with three static radial-gradients (cobalt 14%, mint 12%, rose 9%) plus a faint neutral grid. No CSS filter: blur, no animation.
Performance rules: animate only transform and opacity. Never animate blur, shadow or backdrop-filter. will-change only during an animation. Test with npm run build and npm run preview, not only the dev server.
Anti-AI-look rules: not everything is a card. Vary scale (one big headline, quiet supporting text). Use at most two corner radii. Use few pill tags; prefer inline monospace labels. No gradient text, no emoji, no identical icon-card rows except the topic grid. Add notebook details: section numbers (01, 02), small ruler ticks, margin notes, asymmetric layout.
Contrast: text 4.5:1 minimum, large text and control borders 3:1. Control borders use ink at 60% or #64748B.
Interaction: hover moves up 2px, press scales to 0.98, focus ring 2px cobalt with 2px offset, transitions 150ms ease-out.

## Liquid glass (SVG refraction): navbar and dock only
Reference technique: https://svg-glass-navbar-effect.webflow.io (recreate it, never copy its branding or images).
Layers inside one glass element, back to front: 1) filter layer: absolute, inset 0, inherited radius, backdrop-filter: url(#algoplay-glass); 2) tint layer: rgba(255,255,255,0.22 to 0.35); 3) shine layer: inset box-shadows (white highlight top-left, faint dark bottom-right) and a 1px light border; 4) content layer above, with readable text.
Filter: feTurbulence with a low baseFrequency, then feGaussianBlur, then feDisplacementMap with a small scale (about 20 to 40). Tune it so the grid lines behind the glass visibly bend near its edges while text stays legible. If feTurbulence is slow, use a displacement map rendered once and loaded through feImage.
Browser support: backdrop-filter url() works only in Chromium. Safari and Firefox do not render it, and @supports reports it wrongly, so detect Chromium with the user agent (Chrome, Chromium or Edg, excluding iOS browsers). Everywhere else use backdrop-filter: blur(14px) saturate(160%) with a slightly stronger tint.
Rules: use it only on the navbar and the playback dock. Define the SVG filter once in a hidden svg at the app root. Never animate the filter. When prefers-reduced-transparency or reduced-motion is set, use the plain solid fallback. Text on glass must keep 4.5:1 contrast over any background.
Icons: no refraction on icons. Use glass icon tiles, with a subtle gradient stroke on the glyph and a specular highlight.
Tuned defaults (initial baseline; adjust after visual check in Chrome): baseFrequency = 0.012, feGaussianBlur stdDeviation = 3, displacement scale = 28, backdrop blur = 2.5px (with saturate(145%)), tint = 0.28 (medium; soft 0.22, strong 0.35). Non-Chromium blur fallback: blur(14px) saturate(160%) with tint +0.14 (0.42 medium).
