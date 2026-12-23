import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import {
  ARRAY_CAPACITY,
  accessSteps,
  deleteSteps,
  insertSteps,
  traverseSteps,
} from './arraySteps.js'

function getLineKeys(operation) {
  return new Set(CODE_SNIPPETS.array[operation].cpp.lines.map((line) => line.key))
}

function expectValidLineKeys(steps, operation) {
  const keys = getLineKeys(operation)
  for (const step of steps) {
    expect(keys.has(step.line)).toBe(true)
    expect(typeof step.note).toBe('string')
    expect(step.note.length).toBeGreaterThan(0)
  }
}

describe('accessSteps', () => {
  it('handles normal access and does not mutate input', () => {
    const input = [10, 20, 30, 40, 50]
    const steps = accessSteps(input, 2)

    expect(input).toEqual([10, 20, 30, 40, 50])
    expectValidLineKeys(steps, 'access')
    const last = steps.at(-1)
    expect(last.array).toEqual([10, 20, 30, 40, 50])
    expect(last.size).toBe(5)
    expect(last.highlights).toEqual({ 2: 'done' })
    expect(last.line).toBe('return')
  })

  it('handles first and last index', () => {
    const input = [10, 20, 30]
    const first = accessSteps(input, 0)
    const last = accessSteps(input, 2)

    expectValidLineKeys(first, 'access')
    expectValidLineKeys(last, 'access')
    expect(first.at(-1).highlights).toEqual({ 0: 'done' })
    expect(last.at(-1).highlights).toEqual({ 2: 'done' })
  })

  it('handles invalid negative and out-of-bounds indices', () => {
    const input = [10, 20, 30]
    const neg = accessSteps(input, -1)
    const oob = accessSteps(input, 3)
    const empty = accessSteps([], 0)

    expectValidLineKeys(neg, 'access')
    expectValidLineKeys(oob, 'access')
    expectValidLineKeys(empty, 'access')
    expect(neg.at(-1).line).toBe('return')
    expect(oob.at(-1).line).toBe('return')
    expect(empty.at(-1).line).toBe('return')
  })
})

describe('insertSteps', () => {
  it('inserts into the middle, shifts right, and does not mutate input', () => {
    const input = [10, 20, 30, 40, 50]
    const steps = insertSteps(input, 2, 25)

    expect(input).toEqual([10, 20, 30, 40, 50])
    expectValidLineKeys(steps, 'insert')
    const last = steps.at(-1)
    expect(last.array).toEqual([10, 20, 25, 30, 40, 50])
    expect(last.size).toBe(6)
    expect(last.highlights).toEqual({ 2: 'done' })
  })

  it('inserts at index 0 and at index equal to size without extra shifts at end', () => {
    const input = [10, 20, 30]
    const atStart = insertSteps(input, 0, 5)
    const atEnd = insertSteps(input, 3, 40)

    expectValidLineKeys(atStart, 'insert')
    expectValidLineKeys(atEnd, 'insert')
    expect(atStart.at(-1).array).toEqual([5, 10, 20, 30])
    expect(atStart.at(-1).size).toBe(4)
    expect(atEnd.at(-1).array).toEqual([10, 20, 30, 40])
    expect(atEnd.at(-1).size).toBe(4)
    expect(atEnd.filter((s) => s.line === 'call-insert')).toHaveLength(3)
  })

  it('blocks insertion when array is at full capacity', () => {
    const full = Array.from({ length: ARRAY_CAPACITY }, (_, i) => i + 1)
    const steps = insertSteps(full, 0, 99)

    expect(full).toHaveLength(ARRAY_CAPACITY)
    expectValidLineKeys(steps, 'insert')
    expect(steps.at(-1).array).toEqual(full)
    expect(steps.at(-1).size).toBe(ARRAY_CAPACITY)
    expect(steps.at(-1).line).toBe('bounds')
  })

  it('handles invalid index without mutating input', () => {
    const input = [10, 20]
    const neg = insertSteps(input, -1, 5)
    const oob = insertSteps(input, 3, 5)

    expectValidLineKeys(neg, 'insert')
    expectValidLineKeys(oob, 'insert')
    expect(neg.at(-1).array).toEqual([10, 20])
    expect(oob.at(-1).array).toEqual([10, 20])
    expect(oob.at(-1).line).toBe('bounds')
  })
})

describe('deleteSteps', () => {
  it('deletes from middle, shifts left, and does not mutate input', () => {
    const input = [10, 20, 30, 40, 50]
    const steps = deleteSteps(input, 1)

    expect(input).toEqual([10, 20, 30, 40, 50])
    expectValidLineKeys(steps, 'delete')
    const last = steps.at(-1)
    expect(last.array).toEqual([10, 30, 40, 50])
    expect(last.size).toBe(4)
  })

  it('deletes first and last index cleanly', () => {
    const input = [10, 20, 30]
    const first = deleteSteps(input, 0)
    const last = deleteSteps(input, 2)

    expectValidLineKeys(first, 'delete')
    expectValidLineKeys(last, 'delete')
    expect(first.at(-1).array).toEqual([20, 30])
    expect(last.at(-1).array).toEqual([10, 20])
    expect(last.filter((s) => s.line === 'call-erase')).toHaveLength(2)
  })

  it('deletes the last remaining element to produce an empty array', () => {
    const input = [42]
    const steps = deleteSteps(input, 0)

    expect(input).toEqual([42])
    expectValidLineKeys(steps, 'delete')
    expect(steps.at(-1).array).toEqual([])
    expect(steps.at(-1).size).toBe(0)
  })

  it('handles invalid index and empty array', () => {
    const input = [10, 20]
    const neg = deleteSteps(input, -1)
    const oob = deleteSteps(input, 2)
    const empty = deleteSteps([], 0)

    expectValidLineKeys(neg, 'delete')
    expectValidLineKeys(oob, 'delete')
    expectValidLineKeys(empty, 'delete')
    expect(neg.at(-1).line).toBe('bounds')
    expect(oob.at(-1).line).toBe('bounds')
    expect(empty.at(-1).line).toBe('bounds')
    expect(empty.at(-1).array).toEqual([])
  })
})

describe('traverseSteps', () => {
  it('visits every index sequentially and does not mutate input', () => {
    const input = [10, 20, 30, 40, 50]
    const steps = traverseSteps(input)

    expect(input).toEqual([10, 20, 30, 40, 50])
    expectValidLineKeys(steps, 'traverse')
    const printSteps = steps.filter((s) => s.line === 'print')
    expect(printSteps).toHaveLength(5)
    expect(steps.at(-1).highlights).toEqual({
      0: 'done',
      1: 'done',
      2: 'done',
      3: 'done',
      4: 'done',
    })
  })

  it('handles a single-element and empty array', () => {
    const single = traverseSteps([7])
    const empty = traverseSteps([])

    expectValidLineKeys(single, 'traverse')
    expectValidLineKeys(empty, 'traverse')
    expect(single.filter((s) => s.line === 'print')).toHaveLength(1)
    expect(empty.filter((s) => s.line === 'print')).toHaveLength(0)
    expect(empty.at(-1).array).toEqual([])
    expect(empty.at(-1).size).toBe(0)
  })
})
