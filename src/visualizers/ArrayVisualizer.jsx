import {
  Activity,
  ArrowLeftRight,
  Ban,
  CheckCircle2,
  GitCompareArrows,
  KeyRound,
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
    fallbackLabel: 'swap',
    Icon: ArrowLeftRight,
  },
  out: {
    border: 'border-ink/30 text-muted',
    tone: 'neutral',
    fallbackLabel: 'out',
    Icon: Ban,
  },
}

/**
 * Pure single-step Array visualizer. Renders exactly one step snapshot.
 */
export function ArrayVisualizer({ step, capacity = 10, showCapacity = true }) {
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
            size = {step?.size ?? 0}
            {showCapacity ? ` / capacity ${capacity}` : ''}
          </p>
        </div>
      </div>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col items-center gap-gutter-md">
        {step.liftedKey ? (
          <div
            aria-label={`Lifted key value ${step.liftedKey.value}`}
            className="flex flex-col items-center gap-1"
          >
            <Tag
              tone="amber"
              size="sm"
              icon={<KeyRound size={12} strokeWidth={1.75} />}
            >
              key (from [{step.liftedKey.fromIndex}])
            </Tag>
            <div className="w-14 h-12 rounded bg-white border-2 border-amber text-amber-text flex items-center justify-center font-code text-headline-sm tabular-nums">
              {step.liftedKey.value}
            </div>
          </div>
        ) : null}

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
              const isOut = state === 'out'
              const outsideRange =
                Boolean(step.range) &&
                (idx < step.range.low || idx > step.range.high) &&
                !state
              const cellBorder = meta ? meta.border : 'border-ink text-ink'
              const StateIcon = meta?.Icon
              const stableKey =
                step.ids && step.ids[idx] !== undefined ? step.ids[idx] : idx

              const targetOpacity = isOpenSlot
                ? 0.72
                : isOut
                  ? 0.45
                  : outsideRange
                    ? 0.62
                    : 1

              return (
                <motion.div
                  key={stableKey}
                  layout={prefersReducedMotion ? false : 'position'}
                  transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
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
                        ? { opacity: targetOpacity }
                        : {
                            opacity: targetOpacity,
                            transform:
                              state === 'active'
                                ? 'translateY(-4px)'
                                : 'translateY(0px)',
                          }
                    }
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    aria-label={`Index ${idx}, value ${isOpenSlot ? 'open slot' : value}${
                      state || customLabel
                        ? `, ${customLabel ?? meta?.fallbackLabel ?? ''}`
                        : ''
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
                </motion.div>
              )
            })}
          </div>
        </div>

        {step.tempRow ? (
          <div
            aria-label="Temporary merge array"
            className="w-full max-w-full overflow-x-auto pb-1"
          >
            <div className="inline-flex min-w-full flex-col items-center gap-1.5 px-2">
              <span className="font-code text-code-sm text-muted">
                temp[] buffer (for [{step.tempRow.low}..])
              </span>
              {step.tempRow.values.length === 0 ? (
                <div className="px-3 py-1.5 rounded border border-dashed border-ink/25 bg-white/75 font-code text-code-sm text-muted">
                  empty
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {step.tempRow.values.map((val, tIdx) => {
                    const isNew = tIdx === step.tempRow.activeIndex
                    return (
                      <div
                        key={tIdx}
                        className="flex flex-col items-center gap-1 shrink-0"
                      >
                        <div
                          className={`w-11 h-11 sm:w-12 sm:h-12 rounded bg-white border-2 flex items-center justify-center font-code text-code-md tabular-nums ${
                            isNew
                              ? 'border-cobalt text-cobalt-text font-semibold'
                              : 'border-ink text-ink'
                          }`}
                        >
                          {val}
                        </div>
                        <span className="font-code text-code-sm text-muted tabular-nums">
                          [{tIdx}]
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-code text-code-sm text-muted tabular-nums">
          <span>
            size = <strong className="text-ink font-medium">{step.size}</strong>
            {showCapacity ? ` / ${capacity}` : ''}
          </span>
          {step.range ? (
            <>
              <span aria-hidden="true">·</span>
              <span>
                range ={' '}
                <strong className="text-ink font-medium">
                  [{step.range.low}..{step.range.high}]
                </strong>
              </span>
            </>
          ) : null}
          {step.metrics ? (
            <>
              <span aria-hidden="true">·</span>
              <span>
                comparisons ={' '}
                <strong className="text-ink font-medium">
                  {step.metrics.comparisons}
                </strong>
              </span>
              {step.metrics.mutations !== undefined ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {step.metrics.mutationLabel === 'writes' ? 'writes' : 'swaps'} ={' '}
                    <strong className="text-ink font-medium">
                      {step.metrics.mutations}
                    </strong>
                  </span>
                </>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </MotionConfig>
  )
}
