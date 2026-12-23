import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import {
  STACK_CAPACITY,
  isEmptySteps,
  isFullSteps,
  peekSteps,
  popSteps,
  pushSteps,
  stackSequenceSteps,
} from './stackSteps.js'

function expectValidLines(steps, topicId) {
  const keys = new Set(CODE_SNIPPETS.stack[topicId].cpp.lines.map((l) => l.key))
  for (const step of steps) {
    expect(keys.has(step.line)).toBe(true)
    expect(typeof step.note).toBe('string')
    expect(step.note.length).toBeGreaterThan(0)
    expect(step.top).toBe(step.array.length - 1)
    expect(step.size).toBe(step.array.length)
  }
}

describe('pushSteps', () => {
  it('pushes up to capacity without mutating input in both std and manual modes', () => {
    const input = [10, 20, 30, 40]
    const stdSteps = pushSteps(input, 50, { mode: 'std' })
    const manualSteps = pushSteps(input, 50, { mode: 'manual' })

    expect(input).toEqual([10, 20, 30, 40])
    expectValidLines(stdSteps, 'push-pop')
    expectValidLines(manualSteps, 'using-array')
    const last = stdSteps.at(-1)
    expect(last.array).toEqual([10, 20, 30, 40, 50])
    expect(last.top).toBe(4)
    expect(last.highlights[4]).toBe('done')
  })

  it('handles stack overflow when pushing onto a full stack', () => {
    const full = [1, 2, 3, 4, 5]
    const steps = pushSteps(full, 99, { mode: 'std' })

    expect(full).toEqual([1, 2, 3, 4, 5])
    expectValidLines(steps, 'push-pop')
    const last = steps.at(-1)
    expect(last.array).toEqual([1, 2, 3, 4, 5])
    expect(last.top).toBe(STACK_CAPACITY - 1)
    expect(last.statusTag?.text).toBe('Stack overflow')
    expect(last.line).toBe('push-check')
  })
})

describe('popSteps', () => {
  it('pops down to an empty stack without mutating input in both modes', () => {
    const input = [42]
    const stdSteps = popSteps(input, { mode: 'std' })
    const manualSteps = popSteps(input, { mode: 'manual' })

    expect(input).toEqual([42])
    expectValidLines(stdSteps, 'push-pop')
    expectValidLines(manualSteps, 'using-array')
    const last = stdSteps.at(-1)
    expect(last.array).toEqual([])
    expect(last.top).toBe(-1)
    expect(last.resultValue).toBe(42)
  })

  it('handles stack underflow when popping from an empty stack', () => {
    const input = []
    const steps = popSteps(input, { mode: 'std' })

    expectValidLines(steps, 'push-pop')
    const last = steps.at(-1)
    expect(last.array).toEqual([])
    expect(last.top).toBe(-1)
    expect(last.statusTag?.text).toBe('Stack underflow')
    expect(last.line).toBe('pop-check')
  })
})

describe('peekSteps', () => {
  it('reads the top element without changing the stack in both modes', () => {
    const input = [10, 20, 30]
    const stdSteps = peekSteps(input, { mode: 'std' })
    const manualSteps = peekSteps(input, { mode: 'manual' })

    expect(input).toEqual([10, 20, 30])
    expectValidLines(stdSteps, 'peek')
    expectValidLines(manualSteps, 'using-array')
    const last = stdSteps.at(-1)
    expect(last.array).toEqual([10, 20, 30])
    expect(last.top).toBe(2)
    expect(last.resultValue).toBe(30)
  })

  it('reports empty stack when peeking an empty stack', () => {
    const steps = peekSteps([], { mode: 'std' })
    expectValidLines(steps, 'peek')
    expect(steps.at(-1).array).toEqual([])
    expect(steps.at(-1).statusTag?.text).toBe('Stack is empty')
  })
})

describe('isEmptySteps and isFullSteps', () => {
  it('reports empty and non-empty stacks accurately', () => {
    const nonEmpty = isEmptySteps([10], { mode: 'std' })
    const empty = isEmptySteps([], { mode: 'std' })

    expectValidLines(nonEmpty, 'is-empty')
    expectValidLines(empty, 'is-empty')
    expect(nonEmpty.at(-1).resultValue).toBe(false)
    expect(empty.at(-1).resultValue).toBe(true)
  })

  it('reports non-full and full stacks accurately', () => {
    const notFull = isFullSteps([1, 2, 3, 4], { mode: 'std' })
    const full = isFullSteps([1, 2, 3, 4, 5], { mode: 'std' })

    expectValidLines(notFull, 'is-full')
    expectValidLines(full, 'is-full')
    expect(notFull.at(-1).resultValue).toBe(false)
    expect(full.at(-1).resultValue).toBe(true)
  })
})

describe('stackSequenceSteps', () => {
  it('chains push, push, peek, pop cleanly for demos', () => {
    const steps = stackSequenceSteps([], [
      { type: 'push', value: 10 },
      { type: 'push', value: 20 },
      { type: 'peek' },
      { type: 'pop' },
    ])

    expectValidLines(steps, 'using-array')
    expect(steps.at(-1).array).toEqual([10])
    expect(steps.at(-1).top).toBe(0)
  })
})
