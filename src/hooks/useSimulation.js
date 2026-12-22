import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const BASE_STEP_MS = 900
export const SIMULATION_SPEEDS = [0.5, 1, 2]

/**
 * Steps through an immutable, precomputed array of simulation steps.
 * Stepping backward reads stored steps directly and never re-runs the algorithm.
 */
export function useSimulation(
  steps = [],
  { autoPlay = false, initialSpeed = 1, onReachEnd } = {},
) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [prevSteps, setPrevSteps] = useState(steps)
  const [index, setIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(
    () => Boolean(autoPlay) && !prefersReducedMotion && steps.length > 1,
  )
  const [speed, setSpeedState] = useState(initialSpeed)

  const onReachEndRef = useRef(onReachEnd)
  useEffect(() => {
    onReachEndRef.current = onReachEnd
  })

  if (steps !== prevSteps) {
    setPrevSteps(steps)
    setIndex(0)
    setIsPlaying(
      Boolean(autoPlay) && !prefersReducedMotion && steps.length > 1,
    )
  }

  const totalSteps = steps.length
  const clampedIndex = totalSteps === 0 ? 0 : Math.min(index, totalSteps - 1)
  const step = totalSteps > 0 ? steps[clampedIndex] : null
  const isFirst = clampedIndex <= 0
  const isLast = totalSteps === 0 || clampedIndex >= totalSteps - 1

  useEffect(() => {
    if (!isPlaying || totalSteps <= 1 || clampedIndex >= totalSteps - 1) {
      return undefined
    }

    const delayMs = Math.round(BASE_STEP_MS / speed)
    const timerId = window.setTimeout(() => {
      const nextIdx = clampedIndex + 1
      setIndex(nextIdx)
      if (nextIdx >= totalSteps - 1) {
        setIsPlaying(false)
        onReachEndRef.current?.(steps[totalSteps - 1])
      }
    }, delayMs)

    return () => window.clearTimeout(timerId)
  }, [isPlaying, clampedIndex, totalSteps, speed, steps])

  const play = useCallback(() => {
    if (totalSteps <= 1) return
    setIndex((prev) => (prev >= totalSteps - 1 ? 0 : prev))
    setIsPlaying(true)
  }, [totalSteps])

  const pause = useCallback(() => {
    setIsPlaying(false)
  }, [])

  const next = useCallback(() => {
    setIsPlaying(false)
    if (totalSteps === 0) return
    const nextIdx = Math.min(totalSteps - 1, clampedIndex + 1)
    setIndex(nextIdx)
    if (nextIdx >= totalSteps - 1 && clampedIndex < totalSteps - 1) {
      onReachEndRef.current?.(steps[totalSteps - 1])
    }
  }, [clampedIndex, totalSteps, steps])

  const previous = useCallback(() => {
    setIsPlaying(false)
    setIndex((prev) => Math.max(0, prev - 1))
  }, [])

  const reset = useCallback(() => {
    setIsPlaying(false)
    setIndex(0)
  }, [])

  const jumpTo = useCallback(
    (targetIndex) => {
      setIsPlaying(false)
      if (totalSteps === 0) {
        setIndex(0)
        return
      }
      const safeIdx = Math.max(0, Math.min(totalSteps - 1, targetIndex))
      setIndex(safeIdx)
      if (safeIdx >= totalSteps - 1) {
        onReachEndRef.current?.(steps[totalSteps - 1])
      }
    },
    [totalSteps, steps],
  )

  const setSpeed = useCallback((nextSpeed) => {
    if (SIMULATION_SPEEDS.includes(nextSpeed)) {
      setSpeedState(nextSpeed)
    }
  }, [])

  return {
    index: clampedIndex,
    step,
    totalSteps,
    isPlaying,
    isFirst,
    isLast,
    speed,
    prefersReducedMotion,
    play,
    pause,
    next,
    previous,
    reset,
    jumpTo,
    setSpeed,
  }
}
