import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { MotionConfig, motion } from 'motion/react'
import { BookOpen, Layers, Menu, ShieldCheck, Trophy, X } from 'lucide-react'
import { IconButton, IconTile, LiquidGlass } from '../ui'
import { DEFAULT_GLASS_FILTER } from '../../utils/glassMode.js'

const NAV_ITEMS = [
  {
    id: 'topics',
    label: 'Topics',
    to: '/',
    end: true,
    matchPrefix: '/topics',
    icon: <BookOpen size={14} />,
    tone: 'cobalt',
  },
  {
    id: 'visualizer',
    label: 'Visualizer',
    to: '/visualize/stack',
    end: false,
    matchPrefix: '/visualize',
    icon: <Layers size={14} />,
    tone: 'emerald',
  },
  {
    id: 'quiz',
    label: 'Quiz Arena',
    to: '/quiz',
    end: false,
    matchPrefix: '/quiz',
    icon: <Trophy size={14} />,
    tone: 'amber',
  },
  {
    id: 'admin',
    label: 'Admin Portal',
    to: '/admin',
    end: false,
    matchPrefix: '/admin',
    icon: <ShieldCheck size={14} />,
    tone: 'ink',
  },
]

function isItemRouteActive(item, pathname) {
  if (item.end && pathname === item.to) return true
  if (item.matchPrefix) {
    return (
      pathname === item.matchPrefix ||
      pathname.startsWith(`${item.matchPrefix}/`)
    )
  }
  if (item.end) return false
  return pathname === item.to || pathname.startsWith(`${item.to}/`)
}

export function AppNavbar({ filterConfig = DEFAULT_GLASS_FILTER }) {
  const { pathname } = useLocation()
  const [hoveredNav, setHoveredNav] = useState(null)
  const [menuOpenPath, setMenuOpenPath] = useState(null)
  const menuButtonRef = useRef(null)

  const mobileMenuOpen = menuOpenPath === pathname

  const activeNavId =
    NAV_ITEMS.find((item) => isItemRouteActive(item, pathname))?.id ?? null

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpenPath(null)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileMenuOpen])

  return (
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
            <Link
              to="/"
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
            </Link>

            {/* Center: nav links with sliding liquid-glass lens & hover pill */}
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden md:flex items-center gap-1 relative"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id
                const isHovered = hoveredNav === item.id && !isActive
                return (
                  <NavLink
                    key={item.id}
                    to={item.to}
                    end={item.end}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onFocus={() => setHoveredNav(item.id)}
                    onBlur={() => setHoveredNav(null)}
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
                          key={activeNavId}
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
                  </NavLink>
                )
              })}
            </nav>

            {/* Right: sleek obsidian pill CTA + mobile menu toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/visualize/stack"
                className="hidden sm:inline-flex ui-lift glass-cta-dark min-h-[40px] px-5 items-center justify-center rounded-full font-label text-label-md whitespace-nowrap"
              >
                Open Lab
              </Link>

              <div className="md:hidden">
                <IconButton
                  ref={menuButtonRef}
                  label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  variant="secondary"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-nav"
                  className="rounded-full"
                  onClick={() =>
                    setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
                  }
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
              id="mobile-nav"
              aria-label="Mobile navigation"
              className="md:hidden border-t border-ink/10 px-3 py-2.5 flex flex-wrap gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeNavId === item.id
                return (
                  <NavLink
                    key={item.id}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpenPath(null)}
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
                          key={activeNavId}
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
                  </NavLink>
                )
              })}
              <Link
                to="/visualize/stack"
                onClick={() => setMenuOpenPath(null)}
                className="sm:hidden ui-lift glass-cta-dark min-h-[40px] px-5 inline-flex items-center justify-center rounded-full font-label text-label-md whitespace-nowrap"
              >
                Open Lab
              </Link>
            </nav>
          ) : null}
        </LiquidGlass>
      </header>
    </MotionConfig>
  )
}
