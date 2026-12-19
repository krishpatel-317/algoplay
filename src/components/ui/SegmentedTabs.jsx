import { useRef } from 'react'

export function SegmentedTabs({
  label,
  options = [],
  value,
  onChange,
  size = 'md',
  className = '',
}) {
  const tabRefs = useRef([])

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
    size === 'sm' ? 'px-gutter-sm py-gutter-xs text-label-md' : 'px-gutter-md py-gutter-xs text-label-lg'

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-md bg-ink/[0.06] border border-control-border/50 ${className}`.trim()}
    >
      {options.map((option, index) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange?.(option.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`motion-safe-ui inline-flex items-center gap-1.5 rounded-sm font-label cursor-pointer transition-[background-color,color,box-shadow,transform] duration-state-change ease-state-change focus-ring active:scale-[0.98] ${paddingClass} ${
              selected
                ? 'bg-white text-cobalt-text shadow-sm border border-control-border/40'
                : 'text-ink/80 border border-transparent hover:text-ink hover:bg-white/60'
            }`}
          >
            {option.icon ? (
              <span className="inline-flex shrink-0" aria-hidden="true">
                {option.icon}
              </span>
            ) : null}
            <span>{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
