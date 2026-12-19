---
name: algoplay-glass-design
description: Visual design system for AlgoPlay: cream background with iOS-style glass panels and strong text contrast. Use whenever styling any page, component, card, navbar, panel or visualizer.
---
# AlgoPlay glass design
Palette: base cream #F6F3EC (neutral-warm, NOT yellow), ink #0F172A, muted text #475569 (never lighter), cobalt #2563EB (use #1D4ED8 for small text), amber fill #D97706 (use #92400E for text), emerald #047857, rose #BE123C. Node fill is white with a 2px ink border, never sand or yellow. Avoid large yellow or beige areas.
Background (AppBackground component): cream base, a faint neutral grid (rgba(100,95,85,0.12), 24px), and fixed, heavily blurred glow orbs behind the content: cobalt at 18%, mint at 14%, rose at 10%. Glass looks flat without these.
Glass recipe (.glass): background rgba(255,255,255,0.58); backdrop-filter blur(22px) saturate(160%) (include the -webkit- version); 1px border rgba(255,255,255,0.75); shadow 0 8px 32px rgba(15,23,42,0.08) plus inset 0 1px 0 rgba(255,255,255,0.9); radius 16-20px.
.glass-strong (navbar, playback dock, code panel): white at 0.78, blur 28px. .glass-soft: white at 0.40, small chips only.
Fallbacks: @supports not (backdrop-filter) use white at 0.94. @media (prefers-reduced-transparency: reduce) use solid white. @media (prefers-reduced-motion: reduce) disable non-essential motion.
Rules: glass only on containers (navbar, cards, panels, dock, modals). Never on SVG nodes, bars, table rows or inputs. Never nest glass inside glass; inner items use solid white at 0.7 with no blur. No more than about 12 blurred surfaces on screen at once.
Contrast: text 4.5:1 minimum, large text and control borders 3:1. Control borders (buttons, inputs) use ink at 60% or #64748B, not the faint card border.
Interaction: hover raises opacity and moves up 2px; press scales to 0.98; focus ring 2px cobalt with 2px offset; transitions 150ms ease-out, node moves 280ms cubic-bezier(0.2,0,0,1).
Typography: Space Grotesk for headings, Geist for body and labels, Space Mono for code, numbers and tags (tabular-nums).
