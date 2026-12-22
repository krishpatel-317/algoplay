import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import {
  bubbleSortSteps,
  insertionSortSteps,
  mergeSortSteps,
  quickSortSteps,
  selectionSortSteps,
} from './sortSteps.js'

const SORTS = [
  { id: 'bubble-sort', fn: bubbleSortSteps },
  { id: 'selection-sort', fn: selectionSortSteps },
  { id: 'insertion-sort', fn: insertionSortSteps },
  { id: 'merge-sort', fn: mergeSortSteps },
  { id: 'quick-sort', fn: quickSortSteps },
]

const CASES = [
  { name: 'preset', data: [40, 12, 31, 18, 25] },
  { name: 'one element', data: [7] },
  { name: 'already sorted', data: [1, 2, 3, 4, 5] },
  { name: 'reverse sorted', data: [50, 40, 30, 20, 10] },
  { name: 'duplicates', data: [20, 10, 20, 5, 10] },
  { name: 'all equal', data: [8, 8, 8, 8] },
  { name: 'negatives and zero', data: [-10, 0, 5, -999, 999] },
]

for (const { id, fn } of SORTS) {
  describe(id, () => {
    const validKeys = new Set(CODE_SNIPPETS.array[id].cpp.lines.map((l) => l.key))

    for (const testCase of CASES) {
      it(`sorts ${testCase.name} without mutating input and emits valid line keys`, () => {
        const input = [...testCase.data]
        const snapshot = [...testCase.data]
        const expected = [...testCase.data].sort((a, b) => a - b)

        const steps = fn(input)

        expect(input).toEqual(snapshot)
        expect(steps.length).toBeGreaterThan(0)

        for (const step of steps) {
          expect(validKeys.has(step.line)).toBe(true)
          expect(typeof step.note).toBe('string')
          expect(step.note.length).toBeGreaterThan(0)
          expect(step.ids).toHaveLength(step.array.length)
          expect(new Set(step.ids).size).toBe(step.array.length)
        }

        const last = steps.at(-1)
        expect(last.array).toEqual(expected)
        for (let idx = 0; idx < expected.length; idx += 1) {
          expect(last.highlights[idx]).toBe('done')
        }
      })
    }
  })
}

describe('bubble-sort early exit', () => {
  it('breaks early after first pass when array is already sorted', () => {
    const steps = bubbleSortSteps([1, 2, 3, 4, 5])
    const outerPasses = steps.filter((s) => s.line === 'outer-loop')
    expect(outerPasses).toHaveLength(1)
    expect(steps.at(-1).line).toBe('early-exit')
  })
})
