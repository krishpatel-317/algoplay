import { useState } from 'react'
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GitCompareArrows,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  StepBack,
  StepForward,
  XCircle,
} from 'lucide-react'
import {
  Button,
  GlassCard,
  IconButton,
  NavPill,
  SegmentedTabs,
  Tag,
  TextInput,
} from '../components/ui'

// --- WCAG 2.1 contrast ratio helpers (pure JavaScript, dev-only table) ---

function parseColor(input) {
  const value = input.trim().toLowerCase()
  if (value.startsWith('#')) {
    const hex = value.slice(1)
    const full =
      hex.length === 3
        ? hex
            .split('')
            .map((c) => c + c)
            .join('')
        : hex
    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16),
      a: 1,
    }
  }
  const match = value.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/,
  )
  if (!match) throw new Error(`Unsupported color format: ${input}`)
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
    a: match[4] === undefined ? 1 : Number(match[4]),
  }
}

function blendOver(fgColor, bgColor) {
  const fg = parseColor(fgColor)
  const bg = parseColor(bgColor)
  const a = fg.a
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  }
}

function rgbToHex({ r, g, b }) {
  const toHex = (n) => Math.round(n).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

function channelToLinear(c) {
  const s = c / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

function relativeLuminance(rgb) {
  return (
    0.2126 * channelToLinear(rgb.r) +
    0.7152 * channelToLinear(rgb.g) +
    0.0722 * channelToLinear(rgb.b)
  )
}

function computeContrast(fgInput, bgInput, baseBackdrop = '#F6F3EC') {
  const bg =
    parseColor(bgInput).a < 1 ? blendOver(bgInput, baseBackdrop) : parseColor(bgInput)
  const fg = parseColor(fgInput).a < 1 ? blendOver(fgInput, rgbToHex(bg)) : parseColor(fgInput)
  const l1 = relativeLuminance(fg)
  const l2 = relativeLuminance(bg)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return {
    ratio: (lighter + 0.05) / (darker + 0.05),
    resolvedFg: rgbToHex(fg),
    resolvedBg: rgbToHex(bg),
  }
}

const CONTRAST_PAIRS = [
  { label: 'Ink on Cream (body)', fg: '#0F172A', bg: '#F6F3EC', kind: 'text' },
  { label: 'Muted on Cream', fg: '#475569', bg: '#F6F3EC', kind: 'text' },
  { label: 'Ink on .glass', fg: '#0F172A', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Muted on .glass', fg: '#475569', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Cobalt text on .glass', fg: '#1D4ED8', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Cobalt text on .glass-strong', fg: '#1D4ED8', bg: 'rgba(255,255,255,0.78)', kind: 'text' },
  { label: 'Amber text on .glass', fg: '#92400E', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Emerald on .glass', fg: '#047857', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Rose on .glass', fg: '#BE123C', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'White on Cobalt button', fg: '#FFFFFF', bg: '#2563EB', kind: 'text' },
  { label: 'Ink on Amber fill', fg: '#0F172A', bg: '#D97706', kind: 'text' },
  { label: 'White on Emerald fill', fg: '#FFFFFF', bg: '#047857', kind: 'text' },
  { label: 'White on Rose fill', fg: '#FFFFFF', bg: '#BE123C', kind: 'text' },
  { label: 'Cobalt Tag text on tint', fg: '#1E3A8A', bg: '#DBEAFE', kind: 'text' },
  { label: 'Amber Tag text on tint', fg: '#92400E', bg: '#FEF3C7', kind: 'text' },
  { label: 'Emerald Tag text on tint', fg: '#064E3B', bg: '#D1FAE5', kind: 'text' },
  { label: 'Rose Tag text on tint', fg: '#881337', bg: '#FFE4E6', kind: 'text' },
  { label: 'Display heading on .glass-strong', fg: '#0F172A', bg: 'rgba(255,255,255,0.78)', kind: 'large' },
  { label: 'Control border (#64748B) on Cream', fg: '#64748B', bg: '#F6F3EC', kind: 'border' },
  { label: 'Control border (#64748B) on White', fg: '#64748B', bg: '#FFFFFF', kind: 'border' },
  { label: 'Ink 60% border on White', fg: 'rgba(15,23,42,0.6)', bg: '#FFFFFF', kind: 'border' },
]

const SWATCHES = [
  { name: 'cream', hex: '#F6F3EC', role: 'Base canvas', className: 'bg-cream border border-control-border/60' },
  { name: 'ink', hex: '#0F172A', role: 'Primary text & node border', className: 'bg-ink' },
  { name: 'muted', hex: '#475569', role: 'Secondary text', className: 'bg-muted' },
  { name: 'control-border', hex: '#64748B', role: 'Inputs & buttons border', className: 'bg-control-border' },
  { name: 'cobalt', hex: '#2563EB', role: 'Active / visiting fill', className: 'bg-cobalt' },
  { name: 'cobalt-text', hex: '#1D4ED8', role: 'Small cobalt text', className: 'bg-cobalt-text' },
  { name: 'amber', hex: '#D97706', role: 'Comparing fill', className: 'bg-amber' },
  { name: 'amber-text', hex: '#92400E', role: 'Amber text', className: 'bg-amber-text' },
  { name: 'emerald', hex: '#047857', role: 'Sorted / found', className: 'bg-emerald' },
  { name: 'rose', hex: '#BE123C', role: 'Swap / error / red node', className: 'bg-rose' },
]

const RADIUS_TOKENS = [
  { name: 'sm', value: '6px', className: 'rounded-sm' },
  { name: 'DEFAULT', value: '8px', className: 'rounded' },
  { name: 'md', value: '12px', className: 'rounded-md' },
  { name: 'lg', value: '16px', className: 'rounded-lg' },
  { name: 'xl', value: '20px', className: 'rounded-xl' },
]

const SPACING_TOKENS = [
  { name: 'gutter-xs', value: '4px', widthClass: 'w-gutter-xs' },
  { name: 'gutter-sm', value: '8px', widthClass: 'w-gutter-sm' },
  { name: 'gutter-md', value: '16px', widthClass: 'w-gutter-md' },
  { name: 'gutter-lg', value: '24px', widthClass: 'w-gutter-lg' },
  { name: 'gutter-xl', value: '32px', widthClass: 'w-gutter-xl' },
  { name: 'section', value: '48px', widthClass: 'w-section' },
  { name: 'page-margin', value: '24px', widthClass: 'w-page-margin' },
]

export function StyleguidePage() {
  const [langTab, setLangTab] = useState('java')
  const [categoryTab, setCategoryTab] = useState('linear')
  const [searchValue, setSearchValue] = useState('')
  const [activeNav, setActiveNav] = useState('styleguide')

  const contrastRows = import.meta.env.DEV
    ? CONTRAST_PAIRS.map((pair) => {
        const threshold = pair.kind === 'text' ? 4.5 : 3
        const result = computeContrast(pair.fg, pair.bg)
        return {
          ...pair,
          ...result,
          threshold,
          pass: result.ratio >= threshold,
        }
      })
    : []

  const failingCount = contrastRows.filter((row) => !row.pass).length

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky glass-strong top bar (surface 1 of 10) */}
      <header className="sticky top-0 z-30 px-page-margin pt-gutter-sm">
        <div className="max-w-6xl mx-auto glass-strong rounded-xl px-gutter-md h-16 flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="font-headline text-headline-sm text-ink truncate">
              AlgoPlay
            </span>
            <Tag tone="cobalt" size="sm" icon={<Sparkles size={12} />}>
              Styleguide
            </Tag>
          </div>

          <nav aria-label="Styleguide preview navigation" className="flex items-center gap-gutter-xs overflow-x-auto">
            <NavPill to="/" icon={<ArrowLeft size={14} />}>
              Home
            </NavPill>
            <NavPill
              active={activeNav === 'styleguide'}
              onClick={() => setActiveNav('styleguide')}
            >
              Tokens
            </NavPill>
            <NavPill
              active={activeNav === 'components'}
              onClick={() => setActiveNav('components')}
            >
              Components
            </NavPill>
            <NavPill
              active={activeNav === 'contrast'}
              onClick={() => setActiveNav('contrast')}
            >
              Contrast
            </NavPill>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Intro */}
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink">
            Glass Design System
          </h1>
          <p className="font-body text-body-lg text-muted max-w-prose">
            Neutral-warm cream canvas (<span className="font-code text-code-md text-ink">#F6F3EC</span>) with faint grid, blurred cobalt/mint/rose glow orbs, and crisp high-contrast UI primitives.
          </p>
        </section>

        {/* Glass Surface Variants Row (surfaces 2, 3, 4 — no nesting!) */}
        <section aria-label="Glass surface levels" className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
          <GlassCard variant="default" interactive className="p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-ink">.glass</h2>
              <span className="font-code text-code-sm text-muted">58% / 22px</span>
            </div>
            <p className="font-body text-body-md text-muted">
              Standard cards and panels. Hover lifts 2px and raises opacity.
            </p>
            <div className="surface-inner p-gutter-sm flex items-center justify-between">
              <span className="font-label text-label-md text-ink">Inner item (.surface-inner)</span>
              <span className="font-code text-code-sm text-muted">70%, no blur</span>
            </div>
          </GlassCard>

          <GlassCard variant="strong" interactive className="p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-ink">.glass-strong</h2>
              <span className="font-code text-code-sm text-muted">78% / 28px</span>
            </div>
            <p className="font-body text-body-md text-muted">
              Navbar, playback dock, and code viewer where text density is highest.
            </p>
            <div className="surface-inner p-gutter-sm flex items-center justify-between">
              <span className="font-label text-label-md text-ink">SVG node preview</span>
              <span className="inline-flex w-9 h-7 rounded bg-white border-2 border-ink items-center justify-center font-code text-code-sm tabular-nums">
                18
              </span>
            </div>
          </GlassCard>

          <GlassCard variant="soft" interactive className="p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-sm text-ink">.glass-soft</h2>
              <span className="font-code text-code-sm text-muted">40% / 14px</span>
            </div>
            <p className="font-body text-body-md text-muted">
              Lightweight chips and subtle floating badges only. Never nest inside glass.
            </p>
            <div className="flex flex-wrap gap-gutter-xs">
              <Tag tone="emerald" icon={<CheckCircle2 size={12} />}>Sorted</Tag>
              <Tag tone="amber" icon={<GitCompareArrows size={12} />}>Compare</Tag>
            </div>
          </GlassCard>
        </section>

        {/* Semantic Palette (surface 5) */}
        <GlassCard className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-ink">Semantic Color Tokens</h2>
            <span className="font-code text-code-sm text-muted">No yellow/sand fills</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-sm">
            {SWATCHES.map((swatch) => (
              <div key={swatch.name} className="surface-inner p-gutter-sm flex flex-col gap-gutter-xs">
                <div className={`h-11 w-full rounded ${swatch.className}`} />
                <div className="font-label text-label-md text-ink">{swatch.name}</div>
                <div className="font-code text-code-sm text-muted tabular-nums">{swatch.hex}</div>
                <div className="font-body text-body-sm text-muted">{swatch.role}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Typography Scale (surface 6) */}
        <GlassCard className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-ink">Typography Scale</h2>
            <span className="font-code text-code-sm text-muted">Space Grotesk · Geist · Space Mono</span>
          </div>
          <div className="flex flex-col divide-y divide-ink/10">
            {[
              { token: 'display-lg', spec: '40 / 48 · 700', cls: 'font-display text-display-lg', sample: 'Visualize Every Step' },
              { token: 'headline-lg', spec: '28 / 36 · 700', cls: 'font-headline text-headline-lg', sample: 'Binary Search Tree' },
              { token: 'headline-md', spec: '22 / 28 · 600', cls: 'font-headline text-headline-md', sample: 'Partition & Conquer' },
              { token: 'headline-sm', spec: '18 / 24 · 600', cls: 'font-headline text-headline-sm', sample: 'Big-O Analysis' },
              { token: 'body-lg', spec: '16 / 24 · 400', cls: 'font-body text-body-lg', sample: 'Step forward or backward without re-running the algorithm.' },
              { token: 'body-md', spec: '14 / 21 · 400', cls: 'font-body text-body-md', sample: 'Compare left and right elements before deciding whether to swap.' },
              { token: 'body-sm', spec: '12 / 18 · 400', cls: 'font-body text-body-sm text-muted', sample: 'Caption text stays at muted #475569 or darker for 4.5:1 contrast.' },
              { token: 'label-lg', spec: '14 / 20 · 600', cls: 'font-label text-label-lg', sample: 'Run Visualization' },
              { token: 'label-md', spec: '12 / 16 · 600', cls: 'font-label text-label-md', sample: 'PLAYBACK CONTROLS' },
              { token: 'code-md', spec: '13 / 20 · 400', cls: 'font-code text-code-md tabular-nums', sample: 'stack.push(18); // time: O(1)' },
              { token: 'code-sm', spec: '12 / 16 · 500', cls: 'font-code text-code-sm tabular-nums', sample: 'step 04 / 12 · swaps: 3' },
            ].map((item) => (
              <div key={item.token} className="py-gutter-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-baseline">
                <div className="md:col-span-3 flex flex-col">
                  <span className="font-code text-code-sm text-cobalt-text">{item.token}</span>
                  <span className="font-code text-code-sm text-muted tabular-nums">{item.spec}</span>
                </div>
                <div className={`md:col-span-9 text-ink ${item.cls}`}>{item.sample}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Controls Grid: Buttons + IconButtons (surface 7) & Tags/Tabs/Inputs (surface 8) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
          <GlassCard className="p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-ink">Buttons & IconButtons</h2>
              <p className="font-body text-body-sm text-muted">
                Borders use #64748B for 3:1+ contrast. Hover lifts 2px, press scales 0.98.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <Button variant="primary" iconRight={<ArrowRight size={16} />}>
                  Primary
                </Button>
                <Button variant="secondary" icon={<RotateCcw size={16} />}>
                  Secondary
                </Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="secondary" size="md">Medium</Button>
                <Button variant="secondary" size="lg">Large</Button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-ink/10">
              <h3 className="font-headline text-headline-sm text-ink">IconButton</h3>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <IconButton label="Previous step" variant="secondary">
                  <StepBack size={18} />
                </IconButton>
                <IconButton label="Play simulation" variant="primary">
                  <Play size={18} />
                </IconButton>
                <IconButton label="Next step" variant="secondary">
                  <StepForward size={18} />
                </IconButton>
                <IconButton label="Reset simulation" variant="ghost">
                  <RotateCcw size={18} />
                </IconButton>
                <IconButton label="Disabled action" variant="secondary" disabled>
                  <StepForward size={18} />
                </IconButton>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-ink">Tags & Non-Color Cues</h2>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <Tag tone="cobalt" icon={<Activity size={12} />}>Active</Tag>
                <Tag tone="amber" icon={<GitCompareArrows size={12} />}>Comparing</Tag>
                <Tag tone="emerald" icon={<CheckCircle2 size={12} />}>Sorted O(1)</Tag>
                <Tag tone="rose" icon={<AlertTriangle size={12} />}>Swap / Error</Tag>
                <Tag tone="neutral">Neutral</Tag>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-ink/10">
              <h3 className="font-headline text-headline-sm text-ink">SegmentedTabs</h3>
              <div className="flex flex-col items-start gap-gutter-sm">
                <SegmentedTabs
                  label="Programming language"
                  size="sm"
                  value={langTab}
                  onChange={setLangTab}
                  options={[
                    { value: 'java', label: 'Java' },
                    { value: 'python', label: 'Python' },
                    { value: 'cpp', label: 'C++' },
                  ]}
                />
                <SegmentedTabs
                  label="Topic categories"
                  value={categoryTab}
                  onChange={setCategoryTab}
                  options={[
                    { value: 'all', label: 'All' },
                    { value: 'linear', label: 'Linear' },
                    { value: 'trees', label: 'Trees' },
                    { value: 'sorting', label: 'Sorting' },
                  ]}
                />
              </div>
              <p className="font-body text-body-sm text-muted">
                Tip: focus a tab and press Left / Right / Home / End arrows.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-md border-t border-ink/10">
              <TextInput
                label="Search topics"
                placeholder="e.g. Stack, AVL..."
                icon={<Search size={16} />}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                helperText="Solid white input, never glass."
              />
              <TextInput
                label="Array values"
                defaultValue="7, abc, 18"
                error="Enter comma-separated numbers."
              />
            </div>
          </GlassCard>
        </section>

        {/* Radius & Spacing Tokens (surface 9) */}
        <GlassCard className="p-gutter-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-ink">Radius Scale</h2>
            <div className="flex flex-wrap gap-gutter-sm">
              {RADIUS_TOKENS.map((r) => (
                <div key={r.name} className="surface-inner p-gutter-sm flex flex-col items-center gap-gutter-xs min-w-[78px]">
                  <div className={`w-12 h-12 bg-cobalt-tint border-2 border-cobalt-text ${r.className}`} />
                  <span className="font-code text-code-sm text-ink">{r.name}</span>
                  <span className="font-code text-code-sm text-muted tabular-nums">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-ink">Spacing Tokens</h2>
            <div className="flex flex-col gap-gutter-xs">
              {SPACING_TOKENS.map((s) => (
                <div key={s.name} className="flex items-center gap-gutter-md">
                  <span className="font-code text-code-sm text-ink w-28">{s.name}</span>
                  <span className={`h-3 bg-cobalt rounded-sm shrink-0 ${s.widthClass}`} />
                  <span className="font-code text-code-sm text-muted tabular-nums">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Dev-only WCAG Contrast Table (surface 10) */}
        {import.meta.env.DEV ? (
          <GlassCard className="p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-md text-ink">
                  WCAG Contrast Verification (Dev Only)
                </h2>
                <p className="font-body text-body-sm text-muted">
                  Translucent glass colors are alpha-blended over Cream (#F6F3EC). Text requires 4.5:1; large text & control borders require 3.0:1.
                </p>
              </div>
              <Tag
                tone={failingCount === 0 ? 'emerald' : 'rose'}
                icon={
                  failingCount === 0 ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <XCircle size={14} />
                  )
                }
              >
                {failingCount === 0
                  ? `${contrastRows.length}/${contrastRows.length} Passing`
                  : `${failingCount} Failing`}
              </Tag>
            </div>

            <div className="overflow-x-auto surface-inner">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-ink/15 font-label text-label-md text-ink">
                    <th className="px-gutter-md py-gutter-sm">Pair</th>
                    <th className="px-gutter-md py-gutter-sm">Preview</th>
                    <th className="px-gutter-md py-gutter-sm">Type</th>
                    <th className="px-gutter-md py-gutter-sm">Foreground</th>
                    <th className="px-gutter-md py-gutter-sm">Background</th>
                    <th className="px-gutter-md py-gutter-sm text-right">Ratio</th>
                    <th className="px-gutter-md py-gutter-sm text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 font-body text-body-sm">
                  {contrastRows.map((row) => (
                    <tr
                      key={row.label}
                      className={row.pass ? '' : 'bg-rose-tint text-on-rose-tint'}
                    >
                      <td className="px-gutter-md py-gutter-sm font-label text-label-md text-ink">
                        {row.label}
                      </td>
                      <td className="px-gutter-md py-gutter-sm">
                        {row.kind === 'border' ? (
                          <span
                            className="inline-flex items-center justify-center px-2 py-0.5 rounded-sm font-code text-code-sm"
                            style={{
                              backgroundColor: row.resolvedBg,
                              border: `2px solid ${row.resolvedFg}`,
                              color: '#0F172A',
                            }}
                          >
                            Border
                          </span>
                        ) : (
                          <span
                            className="inline-flex items-center px-2 py-0.5 rounded-sm font-label text-label-md"
                            style={{
                              backgroundColor: row.resolvedBg,
                              color: row.resolvedFg,
                            }}
                          >
                            Aa
                          </span>
                        )}
                      </td>
                      <td className="px-gutter-md py-gutter-sm font-code text-code-sm text-muted">
                        {row.kind} (≥{row.threshold}:1)
                      </td>
                      <td className="px-gutter-md py-gutter-sm font-code text-code-sm text-ink tabular-nums">
                        {row.resolvedFg}
                      </td>
                      <td className="px-gutter-md py-gutter-sm font-code text-code-sm text-ink tabular-nums">
                        {row.resolvedBg}
                      </td>
                      <td className="px-gutter-md py-gutter-sm text-right font-code text-code-sm text-ink tabular-nums">
                        {row.ratio.toFixed(2)}:1
                      </td>
                      <td className="px-gutter-md py-gutter-sm text-right">
                        <Tag
                          tone={row.pass ? 'emerald' : 'rose'}
                          icon={
                            row.pass ? (
                              <CheckCircle2 size={12} />
                            ) : (
                              <XCircle size={12} />
                            )
                          }
                        >
                          {row.pass ? 'PASS' : 'FAIL'}
                        </Tag>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        ) : null}
      </main>
    </div>
  )
}
