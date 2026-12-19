import { useEffect, useState } from 'react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { GlassCard, Tag } from './ui'

const PREVIEW_STEPS = [
  { items: [7], caption: 'stack.push(7);', topIndex: 0 },
  { items: [7, 12], caption: 'stack.push(12);', topIndex: 1 },
  { items: [7, 12, 18], caption: 'stack.push(18);', topIndex: 2 },
]

export function LiveStackPreview() {
  const prefersReducedMotion = useReducedMotion()
  const [stepIndex, setStepIndex] = useState(PREVIEW_STEPS.length - 1)

  useEffect(() => {
    if (prefersReducedMotion) return
    const id = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % PREVIEW_STEPS.length)
    }, 1600)
    return () => window.clearInterval(id)
  }, [prefersReducedMotion])

  const activeStep = prefersReducedMotion
    ? PREVIEW_STEPS[PREVIEW_STEPS.length - 1]
    : PREVIEW_STEPS[stepIndex]

  return (
    <MotionConfig reducedMotion="user">
      <GlassCard
        as="figure"
        className="p-gutter-lg flex flex-col gap-gutter-md m-0"
        aria-label="Live Lab Preview: Stack pushing 7, 12, and 18"
      >
        <div className="flex items-center justify-between gap-2 border-b border-ink/12 pb-gutter-sm">
          <span className="font-label text-label-md text-ink">
            Live Lab Preview: Stack
          </span>
          <Tag tone="emerald" size="sm">
            Push O(1)
          </Tag>
        </div>

        {/* Fixed height prevents layout shift as items push in */}
        <div className="h-[168px] flex flex-col justify-end items-center py-2">
          <div className="flex flex-col-reverse items-center gap-1.5 w-full max-w-[200px]">
            {[0, 1, 2].map((slot) => {
              const value = activeStep.items[slot]
              const isVisible = value !== undefined
              const isTop = slot === activeStep.topIndex

              return (
                <div
                  key={slot}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 w-full h-[46px]"
                >
                  <div className="text-right font-code text-code-sm text-muted tabular-nums">
                    {isVisible ? `[${slot}]` : ''}
                  </div>

                  {isVisible ? (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, transform: 'translateY(-12px) scale(0.96)' }
                      }
                      animate={{
                        opacity: 1,
                        transform: 'translateY(0px) scale(1)',
                      }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className={`w-24 h-11 rounded bg-white border-2 flex items-center justify-center font-code text-headline-sm text-ink tabular-nums ${
                        isTop ? 'border-cobalt' : 'border-ink'
                      }`}
                    >
                      {value}
                    </motion.div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-24 h-11 rounded border border-dashed border-ink/15"
                    />
                  )}

                  <div className="flex items-center">
                    {isVisible && isTop ? (
                      <Tag tone="cobalt" size="sm">
                        TOP
                      </Tag>
                    ) : null}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <figcaption className="rounded bg-cobalt-tint text-on-cobalt-tint px-gutter-md py-2 font-code text-code-sm tabular-nums flex items-center justify-between gap-2">
          <span>{activeStep.caption}</span>
          <span className="opacity-80">top = {activeStep.topIndex}</span>
        </figcaption>
      </GlassCard>
    </MotionConfig>
  )
}
