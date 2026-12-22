import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import { binarySearchSteps, linearSearchSteps } from './searchSteps.js'

function expectValidSnippetLines(steps, topicId) {
  const keys = new Set(CODE_SNIPPETS.array[topicId].cpp.lines.map((l) => l.key))
  for (const step of steps) {
    expect(keys.has(step.line)).toBe(true)
    expect(typeof step.note).toBe('string')
    expect(step.note.length).toBeGreaterThan(0)
    expect(Array.isArray(step.ids)).toBe(true)
    expect(step.ids).toHaveLength(step.array.length)
  }
}

describe('linearSearchSteps', () => {
  it('finds preset target without mutating input', () => {
    const input = [25, 10, 40, 30, 20]
    const steps = linearSearchSteps(input, 30)

    expect(input).toEqual([25, 10, 40, 30, 20])
    expectValidSnippetLines(steps, 'linear-search')
    expect(steps.at(-1).foundIndex).toBe(3)
    expect(steps.at(-1).highlights[3]).toBe('done')
    expect(steps.at(-1).metrics.comparisons).toBe(4)
  })

  it('finds first occurrence when duplicates exist, plus first/last/absent/single cases', () => {
    const dupes = [7, 20, 20, 5]
    const dupSteps = linearSearchSteps(dupes, 20)
    expectValidSnippetLines(dupSteps, 'linear-search')
    expect(dupSteps.at(-1).foundIndex).toBe(1)

    const first = linearSearchSteps([9, 8, 7], 9)
    expect(first.at(-1).foundIndex).toBe(0)

    const last = linearSearchSteps([9, 8, 7], 7)
    expect(last.at(-1).foundIndex).toBe(2)

    const absent = linearSearchSteps([9, 8, 7], 99)
    expectValidSnippetLines(absent, 'linear-search')
    expect(absent.at(-1).foundIndex).toBe(-1)
    expect(absent.at(-1).line).toBe('not-found')

    const singleHit = linearSearchSteps([42], 42)
    expect(singleHit.at(-1).foundIndex).toBe(0)

    const singleMiss = linearSearchSteps([42], 5)
    expect(singleMiss.at(-1).foundIndex).toBe(-1)
  })
})

describe('binarySearchSteps', () => {
  it('finds preset target without mutating input', () => {
    const input = [10, 20, 30, 40, 50]
    const steps = binarySearchSteps(input, 40)

    expect(input).toEqual([10, 20, 30, 40, 50])
    expectValidSnippetLines(steps, 'binary-search')
    expect(steps.at(-1).foundIndex).toBe(3)
    expect(steps.at(-1).highlights[3]).toBe('done')
  })

  it('handles first, last, absent, single-element, and duplicate values', () => {
    const arr = [10, 20, 30, 40, 50]

    const first = binarySearchSteps(arr, 10)
    expectValidSnippetLines(first, 'binary-search')
    expect(first.at(-1).foundIndex).toBe(0)

    const last = binarySearchSteps(arr, 50)
    expectValidSnippetLines(last, 'binary-search')
    expect(last.at(-1).foundIndex).toBe(4)

    const absent = binarySearchSteps(arr, 35)
    expectValidSnippetLines(absent, 'binary-search')
    expect(absent.at(-1).foundIndex).toBe(-1)
    expect(absent.at(-1).line).toBe('not-found')

    const singleHit = binarySearchSteps([15], 15)
    expect(singleHit.at(-1).foundIndex).toBe(0)

    const singleMiss = binarySearchSteps([15], 99)
    expect(singleMiss.at(-1).foundIndex).toBe(-1)

    const allEqual = binarySearchSteps([5, 5, 5, 5], 5)
    expect(allEqual.at(-1).foundIndex).toBe(1)
    expect(allEqual.at(-1).array[allEqual.at(-1).foundIndex]).toBe(5)
  })
})
