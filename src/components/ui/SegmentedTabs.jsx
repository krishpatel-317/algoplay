import { useId, useRef } from 'react'

export function SegmentedTabs({
  label,
  options = [],
  value,
  onChange,
  size = 'md',
  idPrefix,
  className = '',
}) {
  const autoId = useId()
  const prefix = idPrefix ?? autoId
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
    size === 'sm'
      ? 'min-h-[40px] px-gutter-sm py-1.5 text-label-md'
      : 'min-h-[40px] px-gutter-md py-1.5 text-label-lg'

  return (
    <div
      role="tablist"
      aria-label={label}
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-ink/[0.06] border border-ink/20 ${className}`.trim()}
    >
      {options.map((option, index) => {
        const selected = option.value === value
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
            aria-controls={idPrefix ? `${prefix}-panel-${option.value}` : undefined}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange?.(option.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`ui-lift inline-flex items-center gap-1.5 rounded font-label cursor-pointer focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${paddingClass} ${
              selected
                ? 'bg-white text-cobalt-text border border-control-border shadow-sm'
                : 'text-ink/85 border border-transparent hover:text-ink hover:bg-white/50'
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
