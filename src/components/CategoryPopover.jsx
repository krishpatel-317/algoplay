import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'
import { getItemPath } from '../utils/catalogUtils.js'
import { TopicPill } from './TopicPill.jsx'
import { IconButton, IconTile } from './ui'

const VIEWPORT_MARGIN = 16
const CARD_GAP = 12
const MAX_POPOVER_WIDTH = 560
const MAX_POPOVER_HEIGHT = 520

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function getFocusableElements(container) {
  if (!container) return []
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.getAttribute('aria-disabled') !== 'true')
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const onChange = (event) => setIsMobile(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isMobile
}

export function CategoryPopover({ category, anchorEl, onClose }) {
  const { pathname } = useLocation()
  const titleId = useId()
  const isMobile = useIsMobile()
  const prefersReducedMotion = useReducedMotion()
  const popoverRef = useRef(null)
  const scrollAreaRef = useRef(null)
  const initialPathnameRef = useRef(pathname)
  const initialScrollYRef = useRef(0)

  const [position, setPosition] = useState({
    top: 0,
    left: VIEWPORT_MARGIN,
    width: MAX_POPOVER_WIDTH,
    maxHeight: MAX_POPOVER_HEIGHT,
    placement: 'bottom',
    notchLeft: 48,
    originX: '24px',
  })
  const [scrollFades, setScrollFades] = useState({ top: false, bottom: false })

  const updateScrollFades = useCallback(() => {
    const el = scrollAreaRef.current
    if (!el) return
    setScrollFades({
      top: el.scrollTop > 4,
      bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 4,
    })
  }, [])

  const updatePosition = useCallback(() => {
    if (!anchorEl || isMobile) return

    const rect = anchorEl.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const containerWidth = Math.min(1280, vw - VIEWPORT_MARGIN * 2)
    const width = Math.min(MAX_POPOVER_WIDTH, Math.max(280, containerWidth))

    // Align to card's left edge; if that overflows right, align to card's right edge.
    let left = rect.left
    if (left + width > vw - VIEWPORT_MARGIN) {
      left = rect.right - width
    }
    left = clamp(left, VIEWPORT_MARGIN, Math.max(VIEWPORT_MARGIN, vw - width - VIEWPORT_MARGIN))

    const desiredCap = Math.min(Math.round(vh * 0.7), MAX_POPOVER_HEIGHT)
    const measuredHeight = Math.min(popoverRef.current?.scrollHeight ?? 340, desiredCap)
    const spaceBelow = vh - rect.bottom - CARD_GAP - VIEWPORT_MARGIN
    const spaceAbove = rect.top - CARD_GAP - VIEWPORT_MARGIN

    let placement = 'bottom'
    if (spaceBelow >= measuredHeight) {
      placement = 'bottom'
    } else if (spaceAbove >= measuredHeight) {
      placement = 'top'
    } else {
      placement = spaceBelow >= spaceAbove ? 'bottom' : 'top'
    }

    const availableSpace = placement === 'bottom' ? spaceBelow : spaceAbove
    const maxHeight = Math.max(220, Math.min(desiredCap, availableSpace))
    const finalHeight = Math.min(popoverRef.current?.scrollHeight ?? measuredHeight, maxHeight)

    let top =
      placement === 'bottom'
        ? rect.bottom + CARD_GAP
        : rect.top - CARD_GAP - finalHeight
    top = clamp(top, VIEWPORT_MARGIN, Math.max(VIEWPORT_MARGIN, vh - finalHeight - VIEWPORT_MARGIN))

    const anchorCenterX = rect.left + rect.width / 2
    const notchLeft = clamp(anchorCenterX - left - 6, 20, width - 32)

    setPosition({
      top,
      left,
      width,
      maxHeight,
      placement,
      notchLeft,
      originX: `${notchLeft + 6}px`,
    })
  }, [anchorEl, isMobile])

  // Record opening scrollY & position before paint
  useLayoutEffect(() => {
    if (!category || !anchorEl) return
    initialScrollYRef.current = window.scrollY
    initialPathnameRef.current = pathname
    updatePosition()
  }, [category, anchorEl, pathname, updatePosition])

  // Recalculate once after mount to account for exact rendered height and scroll fades
  useEffect(() => {
    if (!category || !anchorEl) return
    const raf = requestAnimationFrame(() => {
      updatePosition()
      updateScrollFades()
    })
    return () => cancelAnimationFrame(raf)
  }, [category, anchorEl, updatePosition, updateScrollFades])

  // Close on route change
  useEffect(() => {
    if (!category) return
    if (pathname !== initialPathnameRef.current) {
      onClose({ restoreFocus: false })
    }
  }, [category, pathname, onClose])

  // Move focus into popover on open
  useEffect(() => {
    if (!category) return
    const raf = requestAnimationFrame(() => {
      const focusables = getFocusableElements(popoverRef.current)
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true })
      } else {
        popoverRef.current?.focus({ preventScroll: true })
      }
    })
    return () => cancelAnimationFrame(raf)
  }, [category, isMobile])

  // Lock page scroll on mobile bottom sheet
  useEffect(() => {
    if (!category || !isMobile) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [category, isMobile])

  // Escape, outside click, focus trap, resize, and scroll-away listeners
  useEffect(() => {
    if (!category) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose({ restoreFocus: true })
        return
      }

      if (event.key === 'Tab') {
        const focusables = getFocusableElements(popoverRef.current)
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    const handlePointerDown = (event) => {
      if (popoverRef.current?.contains(event.target)) return
      if (anchorEl?.contains(event.target)) return
      onClose({ restoreFocus: false })
    }

    const handleResize = () => {
      updatePosition()
      updateScrollFades()
    }

    const handleScroll = () => {
      if (isMobile) return
      if (Math.abs(window.scrollY - initialScrollYRef.current) > 80) {
        onClose({ restoreFocus: false })
      } else {
        updatePosition()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [category, anchorEl, isMobile, onClose, updatePosition, updateScrollFades])

  if (typeof document === 'undefined') return null

  const Icon = category?.icon

  const desktopMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.14 },
      }
    : {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.97 },
        transition: { duration: 0.18, ease: [0.2, 0, 0, 1] },
      }

  const sheetMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.16 },
      }
    : {
        initial: { opacity: 0, y: '100%' },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: '100%' },
        transition: { duration: 0.24, ease: [0.2, 0, 0, 1] },
      }

  const panelSurfaceStyle = {
    background:
      'linear-gradient(155deg, rgba(255, 255, 255, 0.97) 0%, rgba(250, 248, 243, 0.96) 100%)',
    border: '1px solid rgba(15, 23, 42, 0.14)',
    boxShadow:
      '0 18px 36px -12px rgba(15, 23, 42, 0.22), 0 4px 12px -4px rgba(15, 23, 42, 0.1), inset 0 1px 0 rgba(255, 255, 255, 1)',
  }

  return createPortal(
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {category ? (
          isMobile ? (
            <div key={`sheet-${category.id}`} className="fixed inset-0 z-50 flex flex-col justify-end">
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => onClose({ restoreFocus: true })}
                className="absolute inset-0 bg-ink/35"
              />

              <motion.div
                ref={popoverRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
                {...sheetMotion}
                style={panelSurfaceStyle}
                className="relative z-10 w-full max-h-[82vh] rounded-t-[16px] flex flex-col overflow-hidden focus:outline-none"
              >
                <div className="px-gutter-lg pt-gutter-md pb-gutter-sm border-b border-ink/10 flex items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <IconTile tone={category.tone} size="sm">
                      <Icon />
                    </IconTile>
                    <h3
                      id={titleId}
                      className="font-headline text-headline-sm text-ink truncate"
                    >
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/topics/${category.id}`}
                      onClick={() => onClose({ restoreFocus: false })}
                      className="glass-interactive rounded-full px-2.5 py-1.5 inline-flex items-center gap-1 font-label text-label-md text-ink whitespace-nowrap"
                    >
                      <span>View all</span>
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" className="text-muted" />
                    </Link>
                    <IconButton
                      label="Close category menu"
                      variant="secondary"
                      size="sm"
                      onClick={() => onClose({ restoreFocus: true })}
                    >
                      <X size={16} strokeWidth={1.75} />
                    </IconButton>
                  </div>
                </div>

                <div className="relative flex-1 min-h-0 flex flex-col">
                  {scrollFades.top ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-6 z-10"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0))',
                      }}
                    />
                  ) : null}

                  <div
                    ref={scrollAreaRef}
                    onScroll={updateScrollFades}
                    className="overflow-y-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-md"
                  >
                    {category.groups.map((group) => (
                      <section key={group.id} className="flex flex-col gap-2">
                        <h4 className="font-code text-code-sm text-muted">
                          {group.title}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <TopicPill
                              key={item.id}
                              item={item}
                              to={getItemPath(category.id, group.id, item.id)}
                              onSelect={() => onClose({ restoreFocus: false })}
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>

                  {scrollFades.bottom ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 z-10"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(250, 248, 243, 0.98), rgba(250, 248, 243, 0))',
                      }}
                    />
                  ) : null}
                </div>
              </motion.div>
            </div>
          ) : (
            <motion.div
              key={`popover-${category.id}`}
              ref={popoverRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              {...desktopMotion}
              style={{
                position: 'fixed',
                top: position.top,
                left: position.left,
                width: position.width,
                maxHeight: position.maxHeight,
                transformOrigin: `${position.originX} ${
                  position.placement === 'bottom' ? 'top' : 'bottom'
                }`,
                zIndex: 50,
              }}
              className="focus:outline-none"
            >
              {/* Notch pointing at the active category card */}
              <span
                aria-hidden="true"
                style={{
                  left: position.notchLeft,
                  backgroundColor: 'rgba(255, 255, 255, 0.97)',
                  borderTop:
                    position.placement === 'bottom'
                      ? '1px solid rgba(15, 23, 42, 0.14)'
                      : 'none',
                  borderLeft:
                    position.placement === 'bottom'
                      ? '1px solid rgba(15, 23, 42, 0.14)'
                      : 'none',
                  borderBottom:
                    position.placement === 'top'
                      ? '1px solid rgba(15, 23, 42, 0.14)'
                      : 'none',
                  borderRight:
                    position.placement === 'top'
                      ? '1px solid rgba(15, 23, 42, 0.14)'
                      : 'none',
                }}
                className={`absolute w-3 h-3 rotate-45 z-10 pointer-events-none ${
                  position.placement === 'bottom' ? '-top-[6px]' : '-bottom-[6px]'
                }`}
              />

              <div
                style={{
                  ...panelSurfaceStyle,
                  maxHeight: position.maxHeight,
                }}
                className="relative rounded-md flex flex-col overflow-hidden"
              >
                <div className="px-gutter-lg py-gutter-md border-b border-ink/10 flex items-center justify-between gap-3 shrink-0">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <IconTile tone={category.tone} size="sm">
                      <Icon />
                    </IconTile>
                    <h3
                      id={titleId}
                      className="font-headline text-headline-sm text-ink truncate"
                    >
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/topics/${category.id}`}
                      onClick={() => onClose({ restoreFocus: false })}
                      className="glass-interactive rounded-full px-2.5 py-1.5 inline-flex items-center gap-1 font-label text-label-md text-ink whitespace-nowrap"
                    >
                      <span>View all</span>
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" className="text-muted" />
                    </Link>
                    <IconButton
                      label="Close category menu"
                      variant="secondary"
                      size="sm"
                      onClick={() => onClose({ restoreFocus: true })}
                    >
                      <X size={16} strokeWidth={1.75} />
                    </IconButton>
                  </div>
                </div>

                <div className="relative flex-1 min-h-0 flex flex-col">
                  {scrollFades.top ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-6 z-10"
                      style={{
                        background:
                          'linear-gradient(to bottom, rgba(255, 255, 255, 0.97), rgba(255, 255, 255, 0))',
                      }}
                    />
                  ) : null}

                  <div
                    ref={scrollAreaRef}
                    onScroll={updateScrollFades}
                    className="overflow-y-auto px-gutter-lg py-gutter-md flex flex-col gap-gutter-md"
                  >
                    {category.groups.map((group) => (
                      <section key={group.id} className="flex flex-col gap-2">
                        <h4 className="font-code text-code-sm text-muted">
                          {group.title}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <TopicPill
                              key={item.id}
                              item={item}
                              to={getItemPath(category.id, group.id, item.id)}
                              onSelect={() => onClose({ restoreFocus: false })}
                            />
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>

                  {scrollFades.bottom ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 z-10"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(250, 248, 243, 0.98), rgba(250, 248, 243, 0))',
                      }}
                    />
                  ) : null}
                </div>
              </div>
            </motion.div>
          )
        ) : null}
      </AnimatePresence>
    </MotionConfig>,
    document.body,
  )
}
