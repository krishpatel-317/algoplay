import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import {
  Activity,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  GitCompareArrows,
  Layers,
  Menu,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  StepBack,
  StepForward,
  Trophy,
  X,
  XCircle,
} from 'lucide-react'
import {
  Button,
  GlassCard,
  IconButton,
  IconTile,
  LiquidGlass,
  SegmentedTabs,
  Tag,
  TextInput,
} from '../components/ui'
import { DEFAULT_GLASS_FILTER, detectGlassMode } from '../utils/glassMode.js'

// --- WCAG 2.1 contrast ratio helpers (pure JS, dev-only table) ---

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

// Radial peak backdrop colors from AppBackground (.app-paper-bg over #F6F3EC)
const COBALT_RADIAL_PEAK = '#D9DFEC'

const CONTRAST_PAIRS = [
  { label: 'Ink on Cream paper', fg: '#0F172A', bg: '#F6F3EC', kind: 'text' },
  { label: 'Muted on Cream paper', fg: '#475569', bg: '#F6F3EC', kind: 'text' },
  { label: 'Ink on cobalt radial peak', fg: '#0F172A', bg: COBALT_RADIAL_PEAK, kind: 'text' },
  { label: 'Muted on cobalt radial peak', fg: '#475569', bg: COBALT_RADIAL_PEAK, kind: 'text' },
  { label: 'Cobalt text on cobalt peak', fg: '#1D4ED8', bg: COBALT_RADIAL_PEAK, kind: 'text' },
  { label: 'Ink on .panel (lower stop 0.58)', fg: '#0F172A', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Muted on .panel (lower stop 0.58)', fg: '#475569', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Cobalt text on .panel', fg: '#1D4ED8', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Cobalt text on LiquidGlass', fg: '#1D4ED8', bg: 'rgba(255,255,255,0.28)', kind: 'text' },
  { label: 'Ink on LiquidGlass', fg: '#0F172A', bg: 'rgba(255,255,255,0.28)', kind: 'text' },
  { label: 'Amber text on .panel', fg: '#92400E', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Emerald on .panel', fg: '#047857', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'Rose on .panel', fg: '#BE123C', bg: 'rgba(255,255,255,0.58)', kind: 'text' },
  { label: 'White on Cobalt button', fg: '#FFFFFF', bg: '#2563EB', kind: 'text' },
  { label: 'Ink on Amber fill', fg: '#0F172A', bg: '#D97706', kind: 'text' },
  { label: 'White on Emerald fill', fg: '#FFFFFF', bg: '#047857', kind: 'text' },
  { label: 'White on Rose fill', fg: '#FFFFFF', bg: '#BE123C', kind: 'text' },
  { label: 'Cobalt tag text on tint', fg: '#1E3A8A', bg: '#DBEAFE', kind: 'text' },
  { label: 'Amber tag text on tint', fg: '#92400E', bg: '#FEF3C7', kind: 'text' },
  { label: 'Emerald tag text on tint', fg: '#064E3B', bg: '#D1FAE5', kind: 'text' },
  { label: 'Rose tag text on tint', fg: '#881337', bg: '#FFE4E6', kind: 'text' },
  { label: 'Display heading on Cream', fg: '#0F172A', bg: '#F6F3EC', kind: 'large' },
  { label: 'Control border (#64748B) on Cream', fg: '#64748B', bg: '#F6F3EC', kind: 'border' },
  { label: 'Control border (#64748B) on White', fg: '#64748B', bg: '#FFFFFF', kind: 'border' },
  { label: 'Ink 60% border on White', fg: 'rgba(15,23,42,0.6)', bg: '#FFFFFF', kind: 'border' },
]

const ICON_TILE_SPECIMENS = [
  {
    tone: 'cobalt',
    name: 'Active / Visiting',
    token: '#1D4ED8',
    shadow: '20% cobalt',
    note: 'Current node, pointer, or live traversal step.',
    icon: <Activity />,
  },
  {
    tone: 'amber',
    name: 'Comparing',
    token: '#92400E',
    shadow: '20% amber',
    note: 'Two values evaluated before a branch or swap.',
    icon: <GitCompareArrows />,
  },
  {
    tone: 'emerald',
    name: 'Sorted / Found',
    token: '#047857',
    shadow: '20% emerald',
    note: 'Confirmed final position or matching search target.',
    icon: <CheckCircle2 />,
  },
  {
    tone: 'rose',
    name: 'Swap / Error',
    token: '#BE123C',
    shadow: '20% rose',
    note: 'Element exchange, overflow, underflow, or red node.',
    icon: <AlertTriangle />,
  },
]

const SWATCHES = [
  { name: 'cream', hex: '#F6F3EC', usage: 'Paper base', cls: 'bg-cream border border-control-border' },
  { name: 'ink', hex: '#0F172A', usage: 'Body text, 2px node stroke', cls: 'bg-ink' },
  { name: 'muted', hex: '#475569', usage: 'Notes, captions (never lighter)', cls: 'bg-muted' },
  { name: 'control-border', hex: '#64748B', usage: 'Buttons, inputs (3:1+)', cls: 'bg-control-border' },
  { name: 'cobalt', hex: '#2563EB', usage: 'Active fill (#1D4ED8 small text)', cls: 'bg-cobalt' },
  { name: 'amber', hex: '#D97706', usage: 'Compare fill (#92400E text)', cls: 'bg-amber' },
  { name: 'emerald', hex: '#047857', usage: 'Sorted / found state', cls: 'bg-emerald' },
  { name: 'rose', hex: '#BE123C', usage: 'Swap / error / red node', cls: 'bg-rose' },
]

const TRACE_ENTRIES = [
  {
    step: '01',
    op: 'push(7)',
    state: '[7]',
    pointer: 'top = 0',
    note: 'Stack was empty (top = -1). Incremented top to 0 and wrote 7 into the base frame.',
    code: 'stack.push(7);',
    tone: 'cobalt',
    cue: 'active',
  },
  {
    step: '02',
    op: 'push(12)',
    state: '[7, 12]',
    pointer: 'top = 1',
    note: 'Advanced top pointer to index 1. Frame 7 stays undisturbed below.',
    code: 'stack.push(12);',
    tone: 'cobalt',
    cue: 'active',
  },
  {
    step: '03',
    op: 'peek()',
    state: '[7, 12]',
    pointer: 'top = 1',
    note: 'Read the top value (12) without modifying the stack pointer.',
    code: 'int topVal = stack.peek();',
    tone: 'amber',
    cue: 'inspect',
  },
  {
    step: '04',
    op: 'push(18)',
    state: '[7, 12, 18]',
    pointer: 'top = 2',
    note: 'Inserted 18 above 12. Capacity check passed (size 3 of 3 demo frames).',
    code: 'stack.push(18);',
    tone: 'emerald',
    cue: 'done',
  },
  {
    step: '05',
    op: 'push(25) → overflow',
    state: 'rejected',
    pointer: 'cap = 3',
    note: 'Stack is already full (top == cap - 1). Overflow guard rejects push(25) without corrupting frames.',
    code: 'if (top == cap - 1) throw new Overflow();',
    tone: 'rose',
    cue: 'error',
  },
]

const LANG_PREVIEWS = {
  java: 'stack.push(18); // Java (default)',
  python: 'stack.append(18)  # Python',
  cpp: 'stack.push(18); // C++ std::stack',
}

const TOPIC_PREVIEWS = {
  all: 'Showing all DSA topic categories.',
  linear: 'Linear: Arrays, Linked Lists, Stacks, Queues.',
  trees: 'Trees & Graphs: BST, AVL, Heaps, BFS/DFS.',
  sorting: 'Sorting: Bubble, Insertion, Merge, Quick.',
}

const TYPE_SPECIMENS = [
  { token: 'display-lg', spec: 'Fraunces · 48/54 · 600', cls: 'font-display text-display-lg-mobile sm:text-display-lg text-ink', sample: 'Trace the algorithm, not the blur.' },
  { token: 'headline-lg', spec: 'Fraunces · 30/36 · 600', cls: 'font-headline text-headline-lg text-ink', sample: 'Binary Search & Loop Invariants' },
  { token: 'headline-md', spec: 'Fraunces · 24/30 · 600', cls: 'font-headline text-headline-md text-ink', sample: 'Pointer Mechanics' },
  { token: 'headline-sm', spec: 'Fraunces · 19/25 · 600', cls: 'font-headline text-headline-sm text-ink', sample: 'Big-O Reference' },
  { token: 'body-lg', spec: 'Instrument Sans · 16/26 · 400', cls: 'font-body text-body-lg text-ink max-w-[65ch]', sample: 'Stepping backward never re-runs the algorithm. Each step stores an immutable snapshot.' },
  { token: 'body-md', spec: 'Instrument Sans · 14/22 · 400', cls: 'font-body text-body-md text-muted max-w-[65ch]', sample: 'Quiet supporting text stays at #475569 or darker so every margin note stays legible.' },
  { token: 'code-md', spec: 'JetBrains Mono · 13/20 · 400', cls: 'font-code text-code-md text-ink tabular-nums', sample: 'int mid = low + (high - low) / 2; // O(log n)' },
  { token: 'code-sm', spec: 'JetBrains Mono · 12/16 · 500', cls: 'font-code text-code-sm text-muted tabular-nums', sample: 'step 04 / 05  ·  comparisons: 3  ·  swaps: 1' },
]

function validateIntegerList(raw) {
  const trimmed = raw.trim()
  if (!trimmed) return 'Enter at least one integer.'
  const parts = trimmed.split(',')
  for (const part of parts) {
    if (!/^-?\d+$/.test(part.trim())) {
      return 'Use comma-separated integers only.'
    }
  }
  return ''
}

function SectionMargin({ num, title, note }) {
  return (
    <div className="lg:col-span-3 flex flex-col gap-2 lg:pr-6">
      <div className="flex items-baseline gap-2.5">
        <span className="font-code text-code-sm text-cobalt-text tabular-nums">
          {num}
        </span>
        <h2 className="font-headline text-headline-md text-ink">{title}</h2>
      </div>
      <p className="font-body text-body-sm text-muted max-w-[28ch]">{note}</p>
    </div>
  )
}

export function StyleguidePage({
  filterConfig = DEFAULT_GLASS_FILTER,
  onFilterConfigChange,
}) {
  const [activeNav, setActiveNav] = useState('styleguide')
  const [hoveredNav, setHoveredNav] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [langTab, setLangTab] = useState('java')
  const [topicTab, setTopicTab] = useState('linear')
  const [searchValue, setSearchValue] = useState('')
  const [arrayValue, setArrayValue] = useState('7, abc, 18')
  const [arrayTouched, setArrayTouched] = useState(false)
  const [step, setStep] = useState(3)
  const [playing, setPlaying] = useState(false)

  const menuButtonRef = useRef(null)
  const glassMode = detectGlassMode()

  const updateFilter = (patch) => {
    onFilterConfigChange?.((prev) => ({ ...prev, ...patch }))
  }

  const arrayError = validateIntegerList(arrayValue)

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Styleguide — AlgoPlay'
    return () => {
      document.title = prevTitle
    }
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileMenuOpen])

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setStep((s) => {
        if (s >= TRACE_ENTRIES.length - 1) {
          setPlaying(false)
          return s
        }
        return s + 1
      })
    }, 1200)
    return () => window.clearInterval(id)
  }, [playing])

  const navItems = [
    { id: 'topics', label: 'Topics', icon: <BookOpen size={14} />, tone: 'cobalt' },
    { id: 'visualizer', label: 'Visualizer', icon: <Layers size={14} />, tone: 'emerald' },
    { id: 'quiz', label: 'Quiz Arena', icon: <Trophy size={14} />, tone: 'amber' },
    { id: 'styleguide', label: 'Styleguide', icon: <ShieldCheck size={14} />, tone: 'ink' },
  ]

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded focus:bg-cobalt focus:text-white focus:font-label focus:text-label-md"
      >
        Skip to content
      </a>

      {/* REAL BACKDROP-FILTER #1: Floating liquid-glass capsule navbar */}
      <MotionConfig reducedMotion="user">
        <header className="sticky top-4 z-40 px-page-margin pointer-events-none">
          <LiquidGlass
            radius={mobileMenuOpen ? '24px' : '9999px'}
            intensity="medium"
            tintOverride={filterConfig.tint}
            blurOverride={filterConfig.blur}
            className="glass-pill-shell max-w-5xl mx-auto pointer-events-auto"
          >
            <div className="px-2.5 sm:px-3.5 h-14 flex items-center justify-between gap-3">
              {/* Left: sculpted logo badge + wordmark */}
              <a
                href="#main-content"
                className="min-h-[40px] pl-1 pr-2 inline-flex items-center gap-2.5 rounded-full shrink-0"
              >
                <span className="nav-logo-badge w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="2.5" y="10.5" width="3.5" height="6.5" rx="1" fill="#2563EB" />
                    <rect x="8.25" y="6.5" width="3.5" height="10.5" rx="1" fill="#D97706" />
                    <rect x="14" y="3" width="3.5" height="14" rx="1" fill="#047857" />
                  </svg>
                </span>
                <span className="font-headline text-headline-sm text-ink tracking-tight">
                  AlgoPlay
                </span>
              </a>

              {/* Center: nav links with sliding liquid-glass lens & hover pill */}
              <nav
                aria-label="Primary demo navigation"
                onMouseLeave={() => setHoveredNav(null)}
                className="hidden md:flex items-center gap-1 relative"
              >
                {navItems.map((item) => {
                  const isActive = activeNav === item.id
                  const isHovered = hoveredNav === item.id && !isActive
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onMouseEnter={() => setHoveredNav(item.id)}
                      onFocus={() => setHoveredNav(item.id)}
                      onBlur={() => setHoveredNav(null)}
                      onClick={() => setActiveNav(item.id)}
                      className={`relative min-h-[40px] px-3.5 inline-flex items-center gap-2 rounded-full font-label text-label-md whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                        isActive ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {isHovered ? (
                        <motion.span
                          layoutId="nav-glass-hover"
                          aria-hidden="true"
                          transition={{
                            type: 'spring',
                            stiffness: 480,
                            damping: 36,
                            mass: 0.55,
                          }}
                          className="glass-nav-hover-pill absolute inset-0 rounded-full"
                        />
                      ) : null}

                      {isActive ? (
                        <motion.span
                          layoutId="nav-glass-pill"
                          aria-hidden="true"
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 28,
                            mass: 0.85,
                          }}
                          className="glass-nav-active-lens absolute inset-0 rounded-full"
                        >
                          <motion.span
                            key={activeNav}
                            initial={{ x: '-110%', opacity: 0 }}
                            animate={{ x: '110%', opacity: [0, 0.75, 0] }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className="glass-nav-glint"
                          />
                        </motion.span>
                      ) : null}

                      <motion.span
                        className="relative z-10 inline-flex shrink-0"
                        animate={{
                          scale: isActive ? 1.04 : isHovered ? 0.96 : 0.88,
                          opacity: isActive ? 1 : isHovered ? 0.92 : 0.72,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 26,
                        }}
                      >
                        <IconTile tone={item.tone} size="xs">
                          {item.icon}
                        </IconTile>
                      </motion.span>
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  )
                })}
              </nav>

              {/* Right: sleek obsidian pill CTA + mobile menu toggle */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="#scroll-specimen"
                  className="hidden sm:inline-flex ui-lift glass-cta-dark min-h-[40px] px-5 items-center justify-center rounded-full font-label text-label-md whitespace-nowrap"
                >
                  Open Lab
                </a>

                <div className="md:hidden">
                  <IconButton
                    ref={menuButtonRef}
                    label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    variant="secondary"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-demo-nav"
                    className="rounded-full"
                    onClick={() => setMobileMenuOpen((v) => !v)}
                  >
                    {mobileMenuOpen ? (
                      <X size={18} strokeWidth={1.75} />
                    ) : (
                      <Menu size={18} strokeWidth={1.75} />
                    )}
                  </IconButton>
                </div>
              </div>
            </div>

            {mobileMenuOpen ? (
              <nav
                id="mobile-demo-nav"
                aria-label="Mobile demo navigation"
                className="md:hidden border-t border-ink/10 px-3 py-2.5 flex flex-wrap gap-1.5"
              >
                {navItems.map((item) => {
                  const isActive = activeNav === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => {
                        setActiveNav(item.id)
                        setMobileMenuOpen(false)
                      }}
                      className={`relative min-h-[40px] px-3.5 inline-flex items-center gap-2 rounded-full font-label text-label-md whitespace-nowrap cursor-pointer ${
                        isActive ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="mobile-nav-glass-pill"
                          aria-hidden="true"
                          transition={{
                            type: 'spring',
                            stiffness: 340,
                            damping: 28,
                            mass: 0.85,
                          }}
                          className="glass-nav-active-lens absolute inset-0 rounded-full"
                        >
                          <motion.span
                            key={activeNav}
                            initial={{ x: '-110%', opacity: 0 }}
                            animate={{ x: '110%', opacity: [0, 0.75, 0] }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                            className="glass-nav-glint"
                          />
                        </motion.span>
                      ) : null}
                      <span className="relative z-10 inline-flex shrink-0">
                        <IconTile tone={item.tone} size="xs">
                          {item.icon}
                        </IconTile>
                      </span>
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  )
                })}
                <a
                  href="#scroll-specimen"
                  onClick={() => setMobileMenuOpen(false)}
                  className="sm:hidden ui-lift glass-cta-dark min-h-[40px] px-5 inline-flex items-center justify-center rounded-full font-label text-label-md whitespace-nowrap"
                >
                  Open Lab
                </a>
              </nav>
            ) : null}
          </LiquidGlass>
        </header>
      </MotionConfig>

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto px-page-margin pt-gutter-xl pb-32 flex flex-col gap-section"
      >
        {/* Opening editorial specimen — directly on cream paper, no card box */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end pt-4">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink text-balance">
              Lab Notebook &amp; Liquid Glass Sheet
            </h1>
            <p className="font-body text-body-lg text-muted max-w-[62ch]">
              SVG displacement refraction (<code className="font-code text-code-md text-ink">url(#algoplay-glass)</code>)
              on the sticky navbar and floating playback dock only. Scroll past the
              colored sorting bars below to inspect grid and bar bending at the glass edges.
            </p>
          </div>

          <aside className="lg:col-span-4 border-t border-ink/20 pt-gutter-sm grid grid-cols-2 gap-y-2 gap-x-gutter-md font-code text-code-sm tabular-nums">
            <span className="text-muted">active mode</span>
            <span className="text-right">
              <Tag tone={glassMode === 'refraction' ? 'cobalt' : 'amber'} size="sm">
                {glassMode === 'refraction' ? 'refraction' : 'blur fallback'}
              </Tag>
            </span>
            <span className="text-muted">blur budget</span>
            <span className="text-ink text-right">2 active (nav + dock)</span>
            <span className="text-muted">filter scale</span>
            <span className="text-ink text-right">{filterConfig.scale}</span>
            <span className="text-muted">tint / blur</span>
            <span className="text-ink text-right">
              {filterConfig.tint.toFixed(2)} / {filterConfig.blur}px
            </span>
          </aside>
        </section>

        {/* Refraction visibility test strip: colored sorting bars + dev sliders */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <div className="lg:col-span-7 border border-ink/15 rounded-md p-gutter-md bg-white/45 flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-2 font-code text-code-sm">
              <span className="text-ink">refraction scroll strip</span>
              <span className="text-muted">scroll bars under navbar &amp; dock</span>
            </div>
            <div
              aria-label="Colored algorithm bars for testing glass refraction"
              className="h-32 grid grid-cols-10 items-end gap-2 pt-2"
            >
              {[
                { h: '45%', cls: 'bg-cobalt' },
                { h: '78%', cls: 'bg-amber' },
                { h: '34%', cls: 'bg-emerald' },
                { h: '92%', cls: 'bg-rose' },
                { h: '60%', cls: 'bg-cobalt' },
                { h: '86%', cls: 'bg-emerald' },
                { h: '52%', cls: 'bg-amber' },
                { h: '100%', cls: 'bg-ink' },
                { h: '70%', cls: 'bg-rose' },
                { h: '40%', cls: 'bg-cobalt' },
              ].map((bar, idx) => (
                <div
                  key={idx}
                  className={`w-full rounded ${bar.cls}`}
                  style={{ height: bar.h }}
                />
              ))}
            </div>
          </div>

          {import.meta.env.DEV ? (
            <GlassCard className="lg:col-span-5 p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-headline-sm text-ink">
                  Glass Controls (dev)
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onFilterConfigChange?.(DEFAULT_GLASS_FILTER)}
                >
                  Reset
                </Button>
              </div>

              <div className="flex flex-col gap-3 font-code text-code-sm tabular-nums">
                <label className="flex flex-col gap-1">
                  <span className="flex justify-between">
                    <span className="text-ink">displacement scale</span>
                    <span className="text-cobalt-text">{filterConfig.scale}</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={60}
                    step={2}
                    value={filterConfig.scale}
                    onChange={(e) =>
                      updateFilter({ scale: Number(e.target.value) })
                    }
                    className="w-full h-8 accent-cobalt cursor-pointer touch-pan-y"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="flex justify-between">
                    <span className="text-ink">backdrop blur (px)</span>
                    <span className="text-cobalt-text">{filterConfig.blur}px</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={14}
                    step={0.5}
                    value={filterConfig.blur}
                    onChange={(e) =>
                      updateFilter({ blur: Number(e.target.value) })
                    }
                    className="w-full h-8 accent-cobalt cursor-pointer touch-pan-y"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="flex justify-between">
                    <span className="text-ink">tint opacity</span>
                    <span className="text-cobalt-text">
                      {filterConfig.tint.toFixed(2)}
                    </span>
                  </span>
                  <input
                    type="range"
                    min={0.15}
                    max={0.55}
                    step={0.01}
                    value={filterConfig.tint}
                    onChange={(e) =>
                      updateFilter({ tint: Number(e.target.value) })
                    }
                    className="w-full h-8 accent-cobalt cursor-pointer touch-pan-y"
                  />
                </label>
              </div>

              <p className="font-body text-body-sm text-muted">
                Active mode:{' '}
                <strong className="font-code text-code-sm text-ink">
                  {glassMode === 'refraction' ? 'refraction' : 'blur fallback'}
                </strong>{' '}
                (detected via user agent; iOS/Safari/Firefox use frosted blur fallback).
              </p>
            </GlassCard>
          ) : null}
        </section>

        {/* 01 — Surface Hierarchy & Fake Glass */}
        <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <SectionMargin
            num="01"
            title="Surface Budget"
            note="Panels emulate glass using CSS gradients and hairline highlights. Zero GPU blur cost."
          />

          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch">
            <GlassCard className="md:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-headline-sm text-ink">
                    .panel (fake glass)
                  </h3>
                  <span className="font-code text-code-sm text-muted">blur: none</span>
                </div>
                <p className="font-body text-body-md text-muted max-w-[52ch]">
                  Uses a 135deg white gradient (0.82 to 0.58), inner top highlight, and an
                  outer 8% ink hairline. Crisp over radial cream paper with zero scroll lag.
                </p>
              </div>

              <div className="surface-inner p-gutter-sm flex flex-wrap items-center justify-between gap-2">
                <span className="font-body text-body-sm text-ink">
                  Nested item (.surface-inner)
                </span>
                <span className="font-code text-code-sm text-muted tabular-nums">
                  white 72% · radius 8px
                </span>
              </div>
            </GlassCard>

            <div className="md:col-span-5 flex flex-col gap-gutter-sm justify-between border border-ink/15 rounded-md p-gutter-lg bg-white/40">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-headline-sm text-ink">
                  Where real blur lives
                </h3>
                <p className="font-body text-body-sm text-muted">
                  Only fixed chrome that glides over scrolling content gets real frosted blur:
                </p>
              </div>
              <dl className="divide-y divide-ink/12 font-code text-code-sm tabular-nums">
                <div className="py-1.5 flex justify-between gap-2">
                  <dt className="text-ink">Navbar (LiquidGlass)</dt>
                  <dd className="text-cobalt-text">{glassMode}</dd>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <dt className="text-ink">Dock (LiquidGlass)</dt>
                  <dd className="text-cobalt-text">{glassMode}</dd>
                </div>
                <div className="py-1.5 flex justify-between gap-2">
                  <dt className="text-ink">Cards / Tiles / Tags</dt>
                  <dd className="text-muted">none (fake glass)</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* 02 — Semantic Icon Tiles (4 colors, no backdrop-filter) */}
        <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <SectionMargin
            num="02"
            title="Icon Tiles"
            note="40px tiles, 12px radius, white gradient, 20% semantic tinted shadow, stroke 1.75. Zero blur."
          />

          <div className="lg:col-span-9 divide-y divide-ink/12 border-t border-b border-ink/12">
            {ICON_TILE_SPECIMENS.map((item) => (
              <div
                key={item.tone}
                className="py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-md">
                  <IconTile tone={item.tone}>{item.icon}</IconTile>
                  <div>
                    <div className="font-label text-label-lg text-ink">{item.name}</div>
                    <p className="font-body text-body-sm text-muted">{item.note}</p>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-md font-code text-code-sm tabular-nums pl-[56px] sm:pl-0">
                  <span className="text-ink">{item.token}</span>
                  <span className="text-muted">{item.shadow}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 — Typography Specimen (directly on paper, ruled rows) */}
        <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <SectionMargin
            num="03"
            title="Typography"
            note="Fraunces serif headings give warmth and voice. Instrument Sans keeps UI calm. JetBrains Mono carries code and tabular data."
          />

          <div className="lg:col-span-9 divide-y divide-ink/12 border-t border-b border-ink/12">
            {TYPE_SPECIMENS.map((item) => (
              <div
                key={item.token}
                className="py-gutter-md grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-gutter-md items-baseline"
              >
                <div className="md:col-span-4 flex flex-col gap-0.5">
                  <span className="font-code text-code-sm text-cobalt-text">{item.token}</span>
                  <span className="font-code text-code-sm text-muted">{item.spec}</span>
                </div>
                <div className={`md:col-span-8 ${item.cls}`}>{item.sample}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — Palette */}
        <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <SectionMargin
            num="04"
            title="Ink & Paper"
            note="Always pair semantic color with a non-color cue: label, icon, or outline."
          />

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-x-gutter-md gap-y-gutter-lg">
            {SWATCHES.map((swatch) => (
              <div key={swatch.name} className="flex flex-col gap-1.5">
                <div className={`h-14 w-full rounded ${swatch.cls}`} />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-label text-label-md text-ink">{swatch.name}</span>
                  <span className="font-code text-code-sm text-muted tabular-nums">
                    {swatch.hex}
                  </span>
                </div>
                <span className="font-body text-body-sm text-muted">{swatch.usage}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — Controls & Form Primitives */}
        <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <SectionMargin
            num="05"
            title="Controls"
            note="Every control border uses #64748B or ink 60% for 3:1+ contrast. Hover lifts 2px; press scales 0.98."
          />

          <GlassCard className="lg:col-span-9 p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-code text-code-sm text-muted">buttons</span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <Button variant="primary">Run Step</Button>
                  <Button variant="secondary" icon={<RotateCcw size={15} strokeWidth={1.75} />}>
                    Reset
                  </Button>
                  <Button variant="ghost">Cancel</Button>
                  <Button variant="primary" disabled>
                    Locked
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-code text-code-sm text-muted">icon buttons</span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <IconButton label="Previous step" variant="secondary">
                    <StepBack size={18} strokeWidth={1.75} />
                  </IconButton>
                  <IconButton label="Play simulation" variant="primary">
                    <Play size={18} strokeWidth={1.75} />
                  </IconButton>
                  <IconButton label="Next step" variant="secondary">
                    <StepForward size={18} strokeWidth={1.75} />
                  </IconButton>
                  <IconButton label="Reset" variant="ghost">
                    <RotateCcw size={18} strokeWidth={1.75} />
                  </IconButton>
                </div>
              </div>
            </div>

            <div className="border-t border-ink/12 pt-gutter-md grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-code text-code-sm text-muted">segmented tabs (arrow keys)</span>
                <SegmentedTabs
                  idPrefix="lang"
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
                <div
                  id={`lang-panel-${langTab}`}
                  role="tabpanel"
                  aria-labelledby={`lang-tab-${langTab}`}
                  className="surface-inner px-3 py-2 font-code text-code-sm text-ink"
                >
                  {LANG_PREVIEWS[langTab]}
                </div>
                <SegmentedTabs
                  idPrefix="topic"
                  label="Topic categories"
                  size="sm"
                  value={topicTab}
                  onChange={setTopicTab}
                  options={[
                    { value: 'all', label: 'All' },
                    { value: 'linear', label: 'Linear' },
                    { value: 'trees', label: 'Trees' },
                    { value: 'sorting', label: 'Sorting' },
                  ]}
                />
                <div
                  id={`topic-panel-${topicTab}`}
                  role="tabpanel"
                  aria-labelledby={`topic-tab-${topicTab}`}
                  className="font-body text-body-sm text-muted"
                >
                  {TOPIC_PREVIEWS[topicTab]}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-code text-code-sm text-muted">inline tags (use sparingly)</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Tag tone="cobalt" icon={<Activity size={12} strokeWidth={1.75} />}>
                    Active
                  </Tag>
                  <Tag tone="amber" icon={<GitCompareArrows size={12} strokeWidth={1.75} />}>
                    Compare
                  </Tag>
                  <Tag tone="emerald" icon={<CheckCircle2 size={12} strokeWidth={1.75} />}>
                    O(1)
                  </Tag>
                  <Tag tone="rose" icon={<AlertTriangle size={12} strokeWidth={1.75} />}>
                    Overflow
                  </Tag>
                  <Tag tone="neutral">Idle</Tag>
                </div>
              </div>
            </div>

            <div className="border-t border-ink/12 pt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <TextInput
                label="Find a topic"
                placeholder="Stack, AVL Tree, Dijkstra..."
                icon={<Search size={16} strokeWidth={1.75} />}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                helperText="Solid white input, never glass."
              />
              <TextInput
                label="Custom array input"
                value={arrayValue}
                onChange={(e) => {
                  setArrayValue(e.target.value)
                  setArrayTouched(true)
                }}
                error={arrayError}
                announceError={arrayTouched}
                helperText="Valid integers clear the error."
              />
            </div>
          </GlassCard>
        </section>

        {/* 06 — Scroll & Frosted Blur Specimen */}
        <section id="scroll-specimen" className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <SectionMargin
            num="06"
            title="Scroll Specimen"
            note="Scroll past this walkthrough to verify content blurs cleanly under the sticky navbar and floating dock."
          />

          <div className="lg:col-span-9 flex flex-col gap-gutter-lg">
            {/* Crisp SVG node preview — white fill, 2px ink border */}
            <div className="flex flex-wrap items-center justify-between gap-gutter-lg py-gutter-md border-b border-ink/15">
              <div className="flex items-center gap-gutter-md">
                <svg
                  width="112"
                  height="148"
                  viewBox="0 0 112 148"
                  fill="none"
                  role="img"
                  aria-label="Stack containing 7, 12, and 18 on top"
                >
                  <rect
                    x="8"
                    y="10"
                    width="96"
                    height="42"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#2563EB"
                    strokeWidth="2"
                  />
                  <text
                    x="56"
                    y="36"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="18"
                    fontWeight="600"
                  >
                    18
                  </text>
                  <rect
                    x="8"
                    y="58"
                    width="96"
                    height="40"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                  <text
                    x="56"
                    y="83"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="18"
                    fontWeight="600"
                  >
                    12
                  </text>
                  <rect
                    x="8"
                    y="104"
                    width="96"
                    height="40"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                  <text
                    x="56"
                    y="129"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="18"
                    fontWeight="600"
                  >
                    7
                  </text>
                </svg>

                <div className="flex flex-col gap-1">
                  <Tag tone="cobalt">TOP = 2</Tag>
                  <span className="font-code text-code-sm text-muted tabular-nums">
                    push(18) · O(1)
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 max-w-[42ch]">
                <h3 className="font-headline text-headline-sm text-ink">
                  Stack node rule
                </h3>
                <p className="font-body text-body-md text-muted">
                  Visualizer nodes stay flat white with a crisp 2px ink border so pointer
                  highlights (cobalt, amber, emerald, rose) remain unmistakable against the
                  cream grid.
                </p>
              </div>
            </div>

            {/* Long ruled trace log for testing scroll blur */}
            <div className="divide-y divide-ink/12 border-b border-ink/12">
              {TRACE_ENTRIES.map((entry, idx) => {
                const isCurrent = idx === step
                return (
                  <article
                    key={entry.step}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`py-gutter-md px-gutter-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-start rounded ${
                      isCurrent ? 'bg-cobalt-tint/55' : ''
                    }`}
                  >
                    <div className="md:col-span-3 flex flex-col gap-1 font-code text-code-sm tabular-nums">
                      <div className="flex items-baseline gap-2">
                        <span className="text-cobalt-text font-semibold">{entry.step}</span>
                        <span className="text-ink">{entry.op}</span>
                      </div>
                      <Tag tone={entry.tone} size="sm" className="self-start">
                        {entry.cue}
                      </Tag>
                    </div>
                    <div className="md:col-span-6 flex flex-col gap-1">
                      <p className="font-body text-body-md text-ink">{entry.note}</p>
                      <code className="font-code text-code-sm text-muted">{entry.code}</code>
                    </div>
                    <div className="md:col-span-3 md:text-right flex md:flex-col items-center md:items-end gap-2 font-code text-code-sm tabular-nums">
                      <span className="text-ink">{entry.state}</span>
                      <span className="text-muted">{entry.pointer}</span>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* 07 — Dev-only WCAG Contrast Verification */}
        {import.meta.env.DEV ? (
          <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <SectionMargin
              num="07"
              title="Contrast Audit"
              note="Computed live in JS (dev only). Translucent surfaces are alpha-blended over #F6F3EC cream paper and the cobalt radial peak."
            />

            <div className="lg:col-span-9 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-body text-body-sm text-muted">
                  Thresholds: 4.5:1 for normal text, 3.0:1 for large text and control borders.
                </p>
                <Tag
                  tone={failingCount === 0 ? 'emerald' : 'rose'}
                  icon={
                    failingCount === 0 ? (
                      <CheckCircle2 size={12} strokeWidth={1.75} />
                    ) : (
                      <XCircle size={12} strokeWidth={1.75} />
                    )
                  }
                >
                  {failingCount === 0
                    ? `${contrastRows.length}/${contrastRows.length} PASS`
                    : `${failingCount} FAIL`}
                </Tag>
              </div>

              <div
                role="region"
                aria-label="WCAG contrast ratio table"
                tabIndex={0}
                className="overflow-x-auto border border-ink/15 rounded-md bg-white/75"
              >
                <table className="w-full text-left border-collapse">
                  <caption className="sr-only">
                    Live WCAG 2.1 contrast ratio verification for AlgoPlay tokens
                  </caption>
                  <thead>
                    <tr className="border-b border-ink/15 font-label text-label-md text-ink">
                      <th scope="col" className="px-gutter-md py-gutter-sm">Pair</th>
                      <th scope="col" className="px-gutter-md py-gutter-sm">Sample</th>
                      <th scope="col" className="px-gutter-md py-gutter-sm">Type</th>
                      <th scope="col" className="px-gutter-md py-gutter-sm">FG / BG</th>
                      <th scope="col" className="px-gutter-md py-gutter-sm text-right">Ratio</th>
                      <th scope="col" className="px-gutter-md py-gutter-sm text-right">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10 font-body text-body-sm">
                    {contrastRows.map((row) => (
                      <tr
                        key={row.label}
                        className={row.pass ? '' : 'bg-rose-tint text-on-rose-tint'}
                      >
                        <td className="px-gutter-md py-2.5 font-label text-label-md text-ink">
                          {row.label}
                        </td>
                        <td className="px-gutter-md py-2.5">
                          {row.kind === 'border' ? (
                            <span
                              className="inline-flex px-2 py-0.5 rounded font-code text-code-sm"
                              style={{
                                backgroundColor: row.resolvedBg,
                                border: `2px solid ${row.resolvedFg}`,
                                color: '#0F172A',
                              }}
                            >
                              Box
                            </span>
                          ) : (
                            <span
                              className="inline-flex px-2 py-0.5 rounded font-label text-label-md"
                              style={{
                                backgroundColor: row.resolvedBg,
                                color: row.resolvedFg,
                              }}
                            >
                              Aa
                            </span>
                          )}
                        </td>
                        <td className="px-gutter-md py-2.5 font-code text-code-sm text-muted">
                          {row.kind} ≥{row.threshold}
                        </td>
                        <td className="px-gutter-md py-2.5 font-code text-code-sm text-ink tabular-nums whitespace-nowrap">
                          {row.resolvedFg} / {row.resolvedBg}
                        </td>
                        <td className="px-gutter-md py-2.5 text-right font-code text-code-sm text-ink tabular-nums">
                          {row.ratio.toFixed(2)}:1
                        </td>
                        <td className="px-gutter-md py-2.5 text-right">
                          <Tag
                            tone={row.pass ? 'emerald' : 'rose'}
                            icon={
                              row.pass ? (
                                <CheckCircle2 size={12} strokeWidth={1.75} />
                              ) : (
                                <XCircle size={12} strokeWidth={1.75} />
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
            </div>
          </section>
        ) : null}
      </main>

      {/* REAL BACKDROP-FILTER #2: Floating LiquidGlass playback dock */}
      <div className="fixed bottom-4 inset-x-0 z-30 px-page-margin pointer-events-none">
        <LiquidGlass
          role="region"
          aria-label="Demo playback controls"
          radius="12px"
          intensity="medium"
          tintOverride={filterConfig.tint}
          blurOverride={filterConfig.blur}
          className="pointer-events-auto max-w-xl mx-auto"
          contentClassName="px-gutter-md py-2 flex items-center gap-gutter-sm"
        >
          <div className="flex items-center gap-1.5 shrink-0">
            <IconButton
              label="Previous step"
              variant="ghost"
              size="md"
              disabled={step <= 0}
              onClick={() => {
                setPlaying(false)
                setStep((s) => Math.max(0, s - 1))
              }}
            >
              <StepBack size={18} strokeWidth={1.75} />
            </IconButton>
            <IconButton
              label={playing ? 'Pause simulation' : 'Play simulation'}
              variant="primary"
              size="md"
              onClick={() => {
                if (!playing && step >= TRACE_ENTRIES.length - 1) setStep(0)
                setPlaying((p) => !p)
              }}
            >
              {playing ? (
                <Pause size={18} strokeWidth={1.75} />
              ) : (
                <Play size={18} strokeWidth={1.75} />
              )}
            </IconButton>
            <IconButton
              label="Next step"
              variant="ghost"
              size="md"
              disabled={step >= TRACE_ENTRIES.length - 1}
              onClick={() => {
                setPlaying(false)
                setStep((s) => Math.min(TRACE_ENTRIES.length - 1, s + 1))
              }}
            >
              <StepForward size={18} strokeWidth={1.75} />
            </IconButton>
          </div>

          <input
            type="range"
            min={0}
            max={TRACE_ENTRIES.length - 1}
            value={step}
            aria-label="Simulation step scrubber"
            aria-valuetext={`Step ${step + 1} of ${TRACE_ENTRIES.length}: ${TRACE_ENTRIES[step].op}`}
            onChange={(e) => {
              setPlaying(false)
              setStep(Number(e.target.value))
            }}
            className="flex-1 min-w-[72px] h-10 accent-cobalt cursor-pointer touch-pan-y"
          />

          <span className="font-code text-code-sm text-ink tabular-nums whitespace-nowrap shrink-0">
            0{step + 1} / 0{TRACE_ENTRIES.length}
          </span>
        </LiquidGlass>
      </div>
    </div>
  )
}
