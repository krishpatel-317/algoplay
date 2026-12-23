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
  it('pushes up to capacity without mutating input', () => {
    const input = [10, 20, 30, 40]
    const steps = pushSteps(input, 50)

    expect(input).toEqual([10, 20, 30, 40])
    expectValidLines(steps, 'push-pop')
    expectValidLines(steps, 'using-array')
    const last = steps.at(-1)
    expect(last.array).toEqual([10, 20, 30, 40, 50])
    expect(last.top).toBe(4)
    expect(last.highlights[4]).toBe('done')
  })

  it('handles stack overflow when pushing onto a full stack', () => {
    const full = [1, 2, 3, 4, 5]
    const steps = pushSteps(full, 99)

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
  it('pops down to an empty stack without mutating input', () => {
    const input = [42]
    const steps = popSteps(input)

    expect(input).toEqual([42])
    expectValidLines(steps, 'push-pop')
    expectValidLines(steps, 'using-array')
    const last = steps.at(-1)
    expect(last.array).toEqual([])
    expect(last.top).toBe(-1)
    expect(last.resultValue).toBe(42)
  })

  it('handles stack underflow when popping from an empty stack', () => {
    const input = []
    const steps = popSteps(input)

    expectValidLines(steps, 'push-pop')
    const last = steps.at(-1)
    expect(last.array).toEqual([])
    expect(last.top).toBe(-1)
    expect(last.statusTag?.text).toBe('Stack underflow')
    expect(last.line).toBe('pop-check')
  })
})

describe('peekSteps', () => {
  it('reads the top element without changing the stack', () => {
    const input = [10, 20, 30]
    const steps = peekSteps(input)

    expect(input).toEqual([10, 20, 30])
    expectValidLines(steps, 'peek')
    expectValidLines(steps, 'using-array')
    const last = steps.at(-1)
    expect(last.array).toEqual([10, 20, 30])
    expect(last.top).toBe(2)
    expect(last.resultValue).toBe(30)
  })

  it('reports empty stack when peeking an empty stack', () => {
    const steps = peekSteps([])
    expectValidLines(steps, 'peek')
    expect(steps.at(-1).array).toEqual([])
    expect(steps.at(-1).statusTag?.text).toBe('Stack is empty')
  })
})

describe('isEmptySteps and isFullSteps', () => {
  it('reports empty and non-empty stacks accurately', () => {
    const nonEmpty = isEmptySteps([10])
    const empty = isEmptySteps([])

    expectValidLines(nonEmpty, 'is-empty')
    expectValidLines(empty, 'is-empty')
    expect(nonEmpty.at(-1).resultValue).toBe(false)
    expect(empty.at(-1).resultValue).toBe(true)
  })

  it('reports non-full and full stacks accurately', () => {
    const notFull = isFullSteps([1, 2, 3, 4])
    const full = isFullSteps([1, 2, 3, 4, 5])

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
