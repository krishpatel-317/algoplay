import { useEffect, useId, useRef, useState } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { GlassPillContent } from './GlassPillContent.jsx'

export function SegmentedTabs({
  label,
  options = [],
  value,
  onChange,
  size = 'md',
  fullWidth = false,
  idPrefix,
  className = '',
}) {
  const autoId = useId()
  const prefix = idPrefix ?? autoId
  const prefersReducedMotion = useReducedMotion()
  const scrollerRef = useRef(null)
  const tabRefs = useRef([])
  const [hoveredValue, setHoveredValue] = useState(null)
  const [scrollEdges, setScrollEdges] = useState({ left: false, right: false })

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    const syncFades = () => {
      const left = el.scrollLeft > 2
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2
      setScrollEdges((prev) =>
        prev.left === left && prev.right === right ? prev : { left, right },
      )
    }

    const observer = new ResizeObserver(syncFades)
    observer.observe(el)
    el.addEventListener('scroll', syncFades, { passive: true })
    const rafId = window.requestAnimationFrame(syncFades)

    return () => {
      window.cancelAnimationFrame(rafId)
      el.removeEventListener('scroll', syncFades)
      observer.disconnect()
    }
  }, [options.length])

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth + 2) return

    const activeIndex = options.findIndex((option) => option.value === value)
    const activeTab = tabRefs.current[activeIndex]
    if (!activeTab) return

    activeTab.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      inline: 'nearest',
      block: 'nearest',
    })
  }, [value, options, prefersReducedMotion])

  const handleKeyDown = (event, index) => {
    if (!options.length) return
    let nextIndex = -1

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % options.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + options.length) % options.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = options.length - 1
    }

    if (nextIndex !== -1) {
      event.preventDefault()
      onChange?.(options[nextIndex].value)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  const paddingClass =
    size === 'sm' ? 'min-h-[40px] px-3.5' : 'min-h-[40px] px-4'

  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-w-0 max-w-full ${fullWidth ? 'w-full' : ''} ${className}`.trim()}>
        <div className={`glass-capsule-fake max-w-full ${fullWidth ? 'flex w-full' : 'inline-flex'}`}>
          <div
            ref={scrollerRef}
            role="tablist"
            aria-label={label}
            onMouseLeave={() => setHoveredValue(null)}
            className={`glass-capsule-scroller flex flex-nowrap items-center gap-1 p-1.5 overflow-x-auto overflow-y-hidden ${
              fullWidth
                ? 'w-full min-[900px]:grid min-[900px]:grid-flow-col min-[900px]:auto-cols-fr min-[900px]:overflow-visible'
                : ''
            }`.trim()}
          >
            {options.map((option, index) => {
              const selected = option.value === value
              const hovered = hoveredValue === option.value && !selected
              return (
                <button
                  key={option.value}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  id={`${prefix}-tab-${option.value}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={
                    idPrefix ? `${prefix}-panel-${option.value}` : undefined
                  }
                  tabIndex={selected ? 0 : -1}
                  onMouseEnter={() => setHoveredValue(option.value)}
                  onFocus={() => setHoveredValue(option.value)}
                  onBlur={() => setHoveredValue(null)}
                  onClick={() => onChange?.(option.value)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`relative shrink-0 inline-flex items-center justify-center gap-2 rounded-full font-label text-label-md whitespace-nowrap cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${paddingClass} ${
                    fullWidth ? 'min-[900px]:w-full min-[900px]:px-2.5 lg:px-3.5' : ''
                  } ${
                    selected ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <GlassPillContent
                    label={option.label}
                    icon={option.icon}
                    tone={option.tone ?? 'ink'}
                    isActive={selected}
                    isHovered={hovered}
                    activeLayoutId={`${prefix}-glass-pill`}
                    hoverLayoutId={`${prefix}-glass-hover`}
                    glintKey={value}
                  />
                </button>
              )
            })}
          </div>

          {scrollEdges.left ? (
            <span
              aria-hidden="true"
              className="glass-capsule-fade glass-capsule-fade-left"
            />
          ) : null}
          {scrollEdges.right ? (
            <span
              aria-hidden="true"
              className="glass-capsule-fade glass-capsule-fade-right"
            />
          ) : null}
          <span aria-hidden="true" className="glass-capsule-rim" />
        </div>
      </div>
    </MotionConfig>
  )
}
