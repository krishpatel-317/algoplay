import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import { flattenItems } from '../utils/catalogUtils.js'
import {
  accessSteps,
  deleteSteps,
  insertSteps,
  traverseSteps,
} from './arraySteps.js'
import {
  deleteListSteps,
  doublyDemoBuildAndWalkSteps,
  insertListSteps,
  reverseListSteps,
  searchListSteps,
  traverseListSteps,
} from './linkedListSteps.js'
import {
  circularDequeueSteps,
  circularEnqueueSteps,
  createCircularQueueState,
  linearDequeueSteps,
  linearEnqueueSteps,
  linearIsEmptySteps,
  linearIsFullSteps,
  linearPeekFrontSteps,
  stdQueueDequeueSteps,
  stdQueueEnqueueSteps,
  stdQueueIsEmptySteps,
  stdQueueIsFullSteps,
  stdQueuePeekFrontSteps,
} from './queueSteps.js'
import { binarySearchSteps, linearSearchSteps } from './searchSteps.js'
import {
  bubbleSortSteps,
  insertionSortSteps,
  mergeSortSteps,
  quickSortSteps,
  selectionSortSteps,
} from './sortSteps.js'
import {
  isEmptySteps,
  isFullSteps,
  peekSteps,
  popSteps,
  pushSteps,
} from './stackSteps.js'

const TOPIC_TO_SNIPPET_GROUP = {
  array: 'array',
  search: 'array',
  sort: 'array',
  stack: 'stack',
  queue: 'queue',
  circularQueue: 'queue',
  linkedList: 'linkedList',
}

function getLineKeys(group, id) {
  return new Set(CODE_SNIPPETS[group][id].cpp.lines.map((l) => l.key))
}

describe('all 30 built topics have valid C++ snippets with unique line keys', () => {
  const builtItems = flattenItems().filter((item) => item.built)

  it('covers exactly the 30 built topics', () => {
    expect(builtItems).toHaveLength(30)
  })

  for (const item of builtItems) {
    it(`has a unique-key C++ snippet for ${item.categoryId}/${item.groupId}/${item.id}`, () => {
      const snippetGroup = TOPIC_TO_SNIPPET_GROUP[item.engine]
      expect(snippetGroup).toBeTruthy()
      const snippet = CODE_SNIPPETS[snippetGroup]?.[item.id]?.cpp
      expect(snippet).toBeTruthy()
      const keys = snippet.lines.map((l) => l.key)
      expect(new Set(keys).size).toBe(keys.length)
    })
  }
})

describe('execution line order and edge cases', () => {
  it('traces zero-iteration loops and STL container calls cleanly', () => {
    const insEnd = insertSteps([10, 20, 30], 3, 40)
    expect(insEnd.map((s) => s.line)).toEqual([
      'signature',
      'bounds',
      'call-insert',
      'call-insert',
      'call-insert',
      'return',
    ])

    const delEnd = deleteSteps([10, 20, 30], 2)
    expect(delEnd.map((s) => s.line)).toEqual([
      'signature',
      'bounds',
      'call-erase',
      'call-erase',
      'return',
    ])

    const travEmpty = traverseSteps([])
    expect(travEmpty.map((s) => s.line)).toEqual(['signature', 'loop', 'close'])
  })

  it('emits STL and manual search/sort traces without inflating comparison counters', () => {
    const linMiss = linearSearchSteps([10, 20, 30], 99)
    expect(linMiss.map((s) => s.line)).toEqual([
      'signature',
      'call-find',
      'call-find',
      'call-find',
      'call-find',
      'call-find',
      'call-find',
      'call-find',
      'return',
    ])
    expect(linMiss.at(-1).metrics.comparisons).toBe(3)

    const binMiss = binarySearchSteps([10, 20], 99)
    expect(binMiss.at(-2).line).toBe('call-lower-bound')
    expect(binMiss.at(-1).line).toBe('check')
    expect(binMiss.at(-1).metrics.comparisons).toBe(2)

    const sortedBubble = bubbleSortSteps([1, 2, 3])
    expect(sortedBubble.at(-1).line).toBe('early-exit')
    expect(sortedBubble.at(-1).metrics.comparisons).toBe(2)
    expect(sortedBubble.at(-1).metrics.mutations).toBe(0)
  })

  it('traces early returns on bounds error, search hit, stack/queue overflow and underflow', () => {
    expect(accessSteps([10, 20], 5).map((s) => s.line)).toEqual([
      'signature',
      'return',
    ])

    expect(linearSearchSteps([10, 20], 10).map((s) => s.line)).toEqual([
      'signature',
      'call-find',
      'call-find',
      'return',
    ])

    const stdStackOverflow = pushSteps([1, 2, 3, 4, 5], 6, { mode: 'std' })
    expect(stdStackOverflow.map((s) => s.line)).toEqual([
      'push-sig',
      'push-check',
    ])

    const stdStackUnderflow = popSteps([], { mode: 'std' })
    expect(stdStackUnderflow.map((s) => s.line)).toEqual([
      'pop-sig',
      'pop-check',
    ])

    const stackOverflow = pushSteps([1, 2, 3, 4, 5], 6, { mode: 'manual' })
    expect(stackOverflow.map((s) => s.line)).toEqual([
      'push-sig',
      'push-check',
      'isFull-sig',
      'isFull-body',
      'push-check',
    ])

    const stackUnderflow = popSteps([], { mode: 'manual' })
    expect(stackUnderflow.map((s) => s.line)).toEqual([
      'pop-sig',
      'pop-check',
      'isEmpty-sig',
      'isEmpty-body',
      'pop-check',
    ])

    const stdQueueOverflow = stdQueueEnqueueSteps([1, 2, 3, 4, 5], 6)
    expect(stdQueueOverflow.map((s) => s.line)).toEqual([
      'enqueue-sig',
      'enqueue-check',
    ])

    const stdQueueUnderflow = stdQueueDequeueSteps([])
    expect(stdQueueUnderflow.map((s) => s.line)).toEqual([
      'dequeue-sig',
      'dequeue-check',
    ])

    const queueOverflow = linearEnqueueSteps([1, 2, 3, 4, 5], 6)
    expect(queueOverflow.map((s) => s.line)).toEqual([
      'enqueue-sig',
      'enqueue-check',
      'isFull-sig',
      'isFull-body',
      'enqueue-check',
    ])

    const queueUnderflow = linearDequeueSteps([])
    expect(queueUnderflow.map((s) => s.line)).toEqual([
      'dequeue-sig',
      'dequeue-check',
      'isEmpty-sig',
      'isEmpty-body',
      'dequeue-check',
    ])

    const circFull = circularEnqueueSteps(createCircularQueueState([1, 2, 3, 4, 5]), 6)
    expect(circFull.map((s) => s.line)).toEqual([
      'enqueue-sig',
      'enqueue-check',
      'isFull-sig',
      'isFull-body',
      'enqueue-check',
    ])

    const circEmpty = circularDequeueSteps(createCircularQueueState([]))
    expect(circEmpty.map((s) => s.line)).toEqual([
      'dequeue-sig',
      'dequeue-check',
      'isEmpty-sig',
      'isEmpty-body',
      'dequeue-check',
    ])
  })

  it('tracks recursion and helper call labels in mergeSort and quickSort', () => {
    const mergeSteps = mergeSortSteps([30, 10, 20])
    const mergeKeys = getLineKeys('array', 'merge-sort')
    for (const s of mergeSteps) {
      expect(mergeKeys.has(s.line)).toBe(true)
    }
    const mergeCallLabels = new Set(mergeSteps.map((s) => s.callLabel).filter(Boolean))
    expect(mergeCallLabels.has('mergeSort(0, 2)')).toBe(true)
    expect(mergeCallLabels.has('mergeSort(0, 1)')).toBe(true)
    expect(mergeCallLabels.has('merge(0, 0, 1)')).toBe(true)
    expect(mergeCallLabels.has('merge(0, 1, 2)')).toBe(true)

    const quickSteps = quickSortSteps([30, 10, 20])
    const quickKeys = getLineKeys('array', 'quick-sort')
    for (const s of quickSteps) {
      expect(quickKeys.has(s.line)).toBe(true)
    }
    const quickCallLabels = new Set(quickSteps.map((s) => s.callLabel).filter(Boolean))
    expect(quickCallLabels.has('quickSort(0, 2)')).toBe(true)
    expect(quickCallLabels.has('partition(0, 2)')).toBe(true)
  })

  it('verifies remaining engines emit valid snippet keys after granularity updates', () => {
    const checks = [
      [selectionSortSteps([3, 1, 2]), 'array', 'selection-sort'],
      [insertionSortSteps([3, 1, 2]), 'array', 'insertion-sort'],
      [peekSteps([10, 20], { mode: 'std' }), 'stack', 'peek'],
      [isEmptySteps([], { mode: 'std' }), 'stack', 'is-empty'],
      [isFullSteps([1, 2, 3, 4, 5], { mode: 'std' }), 'stack', 'is-full'],
      [peekSteps([10, 20], { mode: 'manual' }), 'stack', 'using-array'],
      [stdQueuePeekFrontSteps([10, 20]), 'queue', 'peek-front'],
      [stdQueueIsEmptySteps([]), 'queue', 'is-empty'],
      [stdQueueIsFullSteps([1, 2, 3, 4, 5]), 'queue', 'is-full'],
      [linearPeekFrontSteps([10, 20]), 'queue', 'using-array'],
      [linearIsEmptySteps([]), 'queue', 'using-array'],
      [linearIsFullSteps([1, 2, 3, 4, 5]), 'queue', 'using-array'],
      [traverseListSteps([10, 20]), 'linkedList', 'traversal'],
      [doublyDemoBuildAndWalkSteps([10, 20]), 'linkedList', 'doubly'],
      [insertListSteps([10, 20], 1, 15), 'linkedList', 'insertion'],
      [deleteListSteps([10, 20], 0), 'linkedList', 'deletion'],
      [searchListSteps([10, 20], 99), 'linkedList', 'searching'],
      [reverseListSteps([10, 20]), 'linkedList', 'reverse'],
    ]

    for (const [steps, group, id] of checks) {
      const valid = getLineKeys(group, id)
      for (const step of steps) {
        expect(valid.has(step.line)).toBe(true)
      }
    }
  })
})
