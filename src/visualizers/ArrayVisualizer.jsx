import {
  Activity,
  ArrowLeftRight,
  CheckCircle2,
  GitCompareArrows,
  Rows3,
} from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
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
    fallbackLabel: 'compare',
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
    fallbackLabel: 'shift',
    Icon: ArrowLeftRight,
  },
}

/**
 * Pure single-step Array visualizer. Renders exactly one step snapshot.
 */
export function ArrayVisualizer({ step, capacity = 10 }) {
  const prefersReducedMotion = Boolean(useReducedMotion())

  if (!step || step.array.length === 0) {
    return (
      <div className="w-full py-gutter-lg px-gutter-md flex flex-col items-center justify-center text-center gap-gutter-sm">
        <div
          aria-hidden="true"
          className="w-16 h-16 rounded border-2 border-dashed border-ink/25 bg-white/80 flex items-center justify-center text-muted"
        >
          <Rows3 size={22} strokeWidth={1.75} />
        </div>
        <div className="flex flex-col gap-1">
          <p className="font-headline text-headline-sm text-ink">
            Array is empty
          </p>
          <p className="font-code text-code-sm text-muted tabular-nums">
            size = {step?.size ?? 0} / capacity {capacity}
          </p>
        </div>
      </div>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col items-center gap-gutter-md">
        <div
          role="region"
          aria-label="Array cells"
          className="w-full overflow-x-auto pb-2"
        >
          <div className="inline-flex min-w-full justify-center items-end gap-2 sm:gap-3 px-2 pt-2">
            {step.array.map((value, idx) => {
              const state = step.highlights?.[idx]
              const customLabel = step.labels?.[idx]
              const meta = state ? HIGHLIGHT_STYLES[state] : null
              const isOpenSlot = value === null || value === undefined
              const cellBorder = meta
                ? meta.border
                : 'border-ink text-ink'
              const StateIcon = meta?.Icon

              return (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-1.5 shrink-0"
                >
                  <div className="min-h-[26px] flex items-center justify-center">
                    {meta ? (
                      <Tag
                        tone={meta.tone}
                        size="sm"
                        icon={
                          StateIcon ? (
                            <StateIcon size={12} strokeWidth={1.75} />
                          ) : null
                        }
                      >
                        {customLabel ?? meta.fallbackLabel}
                      </Tag>
                    ) : customLabel ? (
                      <Tag tone="neutral" size="sm">
                        {customLabel}
                      </Tag>
                    ) : null}
                  </div>

                  <motion.div
                    initial={false}
                    animate={
                      prefersReducedMotion
                        ? { opacity: isOpenSlot ? 0.72 : 1 }
                        : {
                            opacity: isOpenSlot ? 0.72 : 1,
                            transform:
                              state === 'active'
                                ? 'translateY(-4px)'
                                : 'translateY(0px)',
                          }
                    }
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    aria-label={`Index ${idx}, value ${isOpenSlot ? 'open slot' : value}${
                      state ? `, ${customLabel ?? meta.fallbackLabel}` : ''
                    }`}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded bg-white border-2 flex items-center justify-center font-code text-headline-sm tabular-nums select-none ${cellBorder} ${
                      isOpenSlot ? 'border-dashed text-muted' : ''
                    }`.trim()}
                  >
                    {isOpenSlot ? '—' : value}
                  </motion.div>

                  <span className="font-code text-code-sm text-muted tabular-nums">
                    [{idx}]
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-code text-code-sm text-muted tabular-nums">
          <span>
            size = <strong className="text-ink font-medium">{step.size}</strong> / {capacity}
          </span>
          <span aria-hidden="true">·</span>
          <span>0-indexed</span>
        </div>
      </div>
    </MotionConfig>
  )
}
