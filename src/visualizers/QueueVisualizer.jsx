import {
  Activity,
  AlertTriangle,
  Ban,
  CheckCircle2,
  GitCompareArrows,
  ListOrdered,
  RotateCw,
} from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { QUEUE_CAPACITY } from '../engine/queueSteps.js'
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
  out: {
    border: 'border-dashed border-ink/30 text-muted',
    tone: 'neutral',
    fallbackLabel: 'dequeued',
    Icon: Ban,
  },
}

/**
 * Pure single-step Queue visualizer. Renders 5 indexed slots horizontally with
 * FRONT / REAR labels, circular wrap-around indicator, and pointer metrics.
 */
export function QueueVisualizer({ step, showArrayIndices = false }) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const capacity = step?.capacity ?? QUEUE_CAPACITY
  const data = step?.array ?? Array(capacity).fill(null)
  const isCircular = Boolean(step?.isCircular)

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
                <ListOrdered size={13} strokeWidth={1.75} />
              )
            }
          >
            {step.statusTag.text}
          </Tag>
        ) : null}

        <div
          role="region"
          aria-label={isCircular ? 'Circular queue ring slots' : 'Queue slots front to rear'}
          className="w-full overflow-x-auto pb-2"
        >
          <div className="inline-flex min-w-full flex-col items-center gap-2 px-2">
            <div className="inline-flex items-end gap-2 sm:gap-3 pt-2">
              {data.map((value, idx) => {
                const isEmptySlot = value === null || value === undefined
                const state = step?.highlights?.[idx]
                const customLabel = step?.labels?.[idx]
                const meta = state ? HIGHLIGHT_STYLES[state] : null
                const isOut = state === 'out'
                const cellBorder = meta
                  ? meta.border
                  : isEmptySlot
                    ? 'border-dashed border-ink/25 text-muted'
                    : 'border-ink text-ink'
                const StateIcon = meta?.Icon

                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center gap-1.5 shrink-0"
                  >
                    <div className="min-h-[26px] flex items-center justify-center">
                      {customLabel ? (
                        <Tag
                          tone={meta?.tone ?? 'cobalt'}
                          size="sm"
                          icon={
                            StateIcon ? (
                              <StateIcon size={12} strokeWidth={1.75} />
                            ) : null
                          }
                        >
                          {customLabel}
                        </Tag>
                      ) : meta ? (
                        <Tag
                          tone={meta.tone}
                          size="sm"
                          icon={
                            StateIcon ? (
                              <StateIcon size={12} strokeWidth={1.75} />
                            ) : null
                          }
                        >
                          {meta.fallbackLabel}
                        </Tag>
                      ) : null}
                    </div>

                    <motion.div
                      initial={false}
                      animate={
                        prefersReducedMotion
                          ? { opacity: isOut ? 0.5 : isEmptySlot ? 0.65 : 1 }
                          : {
                              opacity: isOut ? 0.5 : isEmptySlot ? 0.65 : 1,
                              transform:
                                state === 'active'
                                  ? 'translateY(-4px)'
                                  : 'translateY(0px)',
                            }
                      }
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      aria-label={`Slot ${idx}, ${
                        isEmptySlot ? 'empty' : `value ${value}`
                      }${customLabel ? `, ${customLabel}` : ''}`}
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded bg-white border-2 flex items-center justify-center font-code text-headline-sm tabular-nums select-none ${cellBorder}`}
                    >
                      {isEmptySlot ? '—' : value}
                    </motion.div>

                    <span className="font-code text-code-sm text-muted tabular-nums">
                      {showArrayIndices ? `data[${idx}]` : `[${idx}]`}
                    </span>
                  </div>
                )
              })}
            </div>

            {isCircular ? (
              <div
                aria-label="Circular wrap-around from last slot back to index 0"
                className={`mt-1 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-code text-code-sm ${
                  step?.wrappedTo !== null && step?.wrappedTo !== undefined
                    ? 'bg-cobalt-tint text-on-cobalt-tint border-cobalt-text/40 font-medium'
                    : 'bg-white/80 text-muted border-ink/15'
                }`}
              >
                <RotateCw size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  [4] wraps to [0] via (index + 1) % {capacity}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-code text-code-sm text-muted tabular-nums">
          {step?.isStdQueue ? (
            <span>
              size = <strong className="text-ink font-medium">{step?.size ?? 0}</strong> / {capacity}
            </span>
          ) : (
            <>
              <span>
                front = <strong className="text-ink font-medium">{step?.front ?? 0}</strong>
              </span>
              <span aria-hidden="true">·</span>
              {isCircular ? (
                <span>
                  count = <strong className="text-ink font-medium">{step?.count ?? 0}</strong> / {capacity}
                </span>
              ) : (
                <>
                  <span>
                    rear = <strong className="text-ink font-medium">{step?.rear ?? -1}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    size = <strong className="text-ink font-medium">{step?.size ?? 0}</strong> / {capacity}
                  </span>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </MotionConfig>
  )
}
