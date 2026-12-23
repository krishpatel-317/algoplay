import {
  Activity,
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  GitCompareArrows,
  Layers,
} from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { STACK_CAPACITY } from '../engine/stackSteps.js'
import { Tag } from '../components/ui'

const HIGHLIGHT_STYLES = {
  active: {
    border: 'border-cobalt text-cobalt-text',
    tone: 'cobalt',
    fallbackLabel: 'active',
    Icon: Activity,
  },
  compare: {
    border: 'border-amber text-amber-text',
    tone: 'amber',
    fallbackLabel: 'checking',
    Icon: GitCompareArrows,
  },
  done: {
    border: 'border-emerald text-emerald',
    tone: 'emerald',
    fallbackLabel: 'done',
    Icon: CheckCircle2,
  },
  shift: {
    border: 'border-rose text-rose',
    tone: 'rose',
    fallbackLabel: 'error',
    Icon: AlertTriangle,
  },
}

/**
 * Pure single-step Stack visualizer. Renders bottom-to-top vertical slots,
 * TOP pointer, optional error/status tag, and optional side-by-side array view.
 */
export function StackVisualizer({ step, showArraySlots = false }) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const capacity = step?.capacity ?? STACK_CAPACITY
  const items = step?.array ?? []
  const topIndex = step?.top ?? items.length - 1
  const slots = Array.from({ length: capacity }, (_, i) => i)

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col items-center gap-gutter-md">
        {step?.statusTag ? (
          <Tag
            tone={step.statusTag.tone}
            size="md"
            icon={
              step.statusTag.tone === 'rose' ? (
                <AlertTriangle size={13} strokeWidth={1.75} />
              ) : step.statusTag.tone === 'emerald' ? (
                <CheckCircle2 size={13} strokeWidth={1.75} />
              ) : (
                <Layers size={13} strokeWidth={1.75} />
              )
            }
          >
            {step.statusTag.text}
          </Tag>
        ) : null}

        <div
          className={`w-full flex flex-col ${
            showArraySlots ? 'lg:flex-row lg:items-center lg:justify-center lg:gap-gutter-xl' : 'items-center'
          } items-center gap-gutter-lg`}
        >
          {/* Vertical stack: index 0 at bottom, capacity - 1 at top */}
          <div
            role="region"
            aria-label="Stack slots bottom to top"
            className="flex flex-col items-center gap-2"
          >
            <span className="font-code text-code-sm text-muted">
              Stack (bottom → top)
            </span>

            <div className="flex flex-col-reverse gap-2 p-gutter-sm rounded border-x-2 border-b-2 border-ink/25 bg-white/45">
              {slots.map((slotIdx) => {
                const hasValue = slotIdx < items.length
                const value = hasValue ? items[slotIdx] : null
                const isTop = slotIdx === topIndex
                const state = step?.highlights?.[slotIdx]
                const customLabel = step?.labels?.[slotIdx]
                const meta = state ? HIGHLIGHT_STYLES[state] : null
                const cellBorder = meta
                  ? meta.border
                  : hasValue
                    ? 'border-ink text-ink'
                    : 'border-dashed border-ink/25 text-muted'

                return (
                  <div
                    key={slotIdx}
                    className="grid grid-cols-[44px_112px_minmax(96px,auto)] sm:grid-cols-[48px_128px_minmax(112px,auto)] items-center gap-2"
                  >
                    <span className="text-right font-code text-code-sm text-muted tabular-nums">
                      [{slotIdx}]
                    </span>

                    <motion.div
                      initial={false}
                      animate={
                        prefersReducedMotion
                          ? { opacity: hasValue ? 1 : 0.65 }
                          : {
                              opacity: hasValue ? 1 : 0.65,
                              transform:
                                state === 'active'
                                  ? 'translateY(-2px)'
                                  : 'translateY(0px)',
                            }
                      }
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      aria-label={`Slot ${slotIdx}, ${
                        hasValue ? `value ${value}` : 'empty'
                      }${isTop ? ', TOP' : ''}${
                        state ? `, ${customLabel ?? meta.fallbackLabel}` : ''
                      }`}
                      className={`h-11 rounded bg-white border-2 flex items-center justify-center font-code text-headline-sm tabular-nums select-none ${cellBorder}`}
                    >
                      {hasValue ? value : 'empty'}
                    </motion.div>

                    <div className="flex items-center">
                      {isTop || customLabel ? (
                        <Tag
                          tone={meta?.tone ?? (isTop ? 'cobalt' : 'neutral')}
                          size="sm"
                        >
                          {customLabel ?? 'TOP'}
                        </Tag>
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </div>

            {topIndex === -1 ? (
              <div className="inline-flex items-center gap-1.5 font-code text-code-sm text-muted">
                <ArrowDown size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  TOP = <strong className="text-ink font-medium">-1</strong> (empty)
                </span>
              </div>
            ) : null}
          </div>

          {/* Backing array slots shown side-by-side for Using Array */}
          {showArraySlots ? (
            <div
              role="region"
              aria-label="Backing array representation"
              className="w-full lg:w-auto flex flex-col items-center gap-2"
            >
              <span className="font-code text-code-sm text-muted">
                Backing array data[CAPACITY]
              </span>
              <div className="max-w-full overflow-x-auto pb-1">
                <div className="inline-flex items-end gap-2 px-2">
                  {slots.map((slotIdx) => {
                    const hasValue = slotIdx < items.length
                    const value = hasValue ? items[slotIdx] : null
                    const isTop = slotIdx === topIndex
                    const state = step?.highlights?.[slotIdx]
                    const meta = state ? HIGHLIGHT_STYLES[state] : null

                    return (
                      <div
                        key={slotIdx}
                        className="flex flex-col items-center gap-1 shrink-0"
                      >
                        <div className="min-h-[24px] flex items-center">
                          {isTop ? (
                            <Tag tone={meta?.tone ?? 'cobalt'} size="sm">
                              top={topIndex}
                            </Tag>
                          ) : null}
                        </div>
                        <div
                          className={`w-13 h-13 rounded bg-white border-2 flex items-center justify-center font-code text-code-md tabular-nums ${
                            meta
                              ? meta.border
                              : hasValue
                                ? 'border-ink text-ink'
                                : 'border-dashed border-ink/25 text-muted'
                          }`}
                        >
                          {hasValue ? value : '—'}
                        </div>
                        <span className="font-code text-code-sm text-muted tabular-nums">
                          data[{slotIdx}]
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-code text-code-sm text-muted tabular-nums">
          <span>
            top = <strong className="text-ink font-medium">{topIndex}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            size = <strong className="text-ink font-medium">{items.length}</strong> / {capacity}
          </span>
        </div>
      </div>
    </MotionConfig>
  )
}
