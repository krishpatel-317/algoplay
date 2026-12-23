import { useEffect, useRef } from 'react'
import { Code2 } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { CODE_SNIPPETS } from '../../data/codeSnippets.js'
import { Tag } from '../ui'

export function CodePanel({
  topic = 'array',
  operation,
  activeLine = null,
  callLabel = null,
  focusKey = null,
}) {
  const snippet = CODE_SNIPPETS[topic]?.[operation]?.cpp
  const prefersReducedMotion = Boolean(useReducedMotion())
  const scrollerRef = useRef(null)
  const lineRefs = useRef({})

  const scrollTargetKey = activeLine ?? focusKey

  useEffect(() => {
    const container = scrollerRef.current
    if (!container || !scrollTargetKey) return
    const targetEl = lineRefs.current[scrollTargetKey]
    if (!targetEl) return

    // Scroll only inside the code container; never scroll the outer page.
    const containerHeight = container.clientHeight
    const targetTop = targetEl.offsetTop
    const targetHeight = targetEl.offsetHeight
    const viewTop = container.scrollTop
    const viewBottom = viewTop + containerHeight
    const padding = 24

    if (targetTop < viewTop + padding || targetTop + targetHeight > viewBottom - padding) {
      const nextTop = Math.max(
        0,
        targetTop - Math.round((containerHeight - targetHeight) / 2),
      )
      container.scrollTo({
        top: nextTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    }
  }, [scrollTargetKey, prefersReducedMotion])

  if (!snippet) return null

  return (
    <section
      aria-label="C++ code reference"
      className="surface-inner p-gutter-md flex flex-col gap-gutter-sm min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Code2
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-cobalt-text shrink-0"
          />
          <h3 className="font-headline text-headline-sm text-ink truncate">
            C++ Implementation
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {callLabel ? (
            <Tag tone="neutral" size="sm">
              {callLabel}
            </Tag>
          ) : null}
          <Tag tone="cobalt" size="sm">
            {snippet.label}
          </Tag>
        </div>
      </div>

      <div
        ref={scrollerRef}
        role="region"
        aria-label="C++ source code"
        tabIndex={0}
        className="relative max-h-[340px] lg:max-h-[540px] overflow-auto rounded border border-ink/15 bg-white"
      >
        <pre className="m-0 py-2 font-code text-code-md leading-6">
          <code className="block min-w-max">
            {snippet.lines.map((line, idx) => {
              const isActive = Boolean(activeLine) && line.key === activeLine
              return (
                <div
                  key={line.key}
                  ref={(el) => {
                    if (el) {
                      lineRefs.current[line.key] = el
                    } else {
                      delete lineRefs.current[line.key]
                    }
                  }}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex items-center gap-2.5 px-3 py-0.5 whitespace-pre ${
                    isActive
                      ? 'bg-cobalt-tint text-on-cobalt-tint border-l-4 border-cobalt font-medium'
                      : 'text-ink border-l-4 border-transparent'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-3.5 shrink-0 inline-flex items-center justify-center text-[11px] leading-none ${
                      isActive ? 'text-cobalt-text font-bold' : ''
                    }`}
                  >
                    {isActive ? '▶' : ''}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-5 text-right text-code-sm text-muted select-none tabular-nums shrink-0"
                  >
                    {idx + 1}
                  </span>
                  <span>{line.text}</span>
                </div>
              )
            })}
          </code>
        </pre>
      </div>
    </section>
  )
}
