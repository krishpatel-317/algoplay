import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import {
  deleteListSteps,
  doublyDemoBuildAndWalkSteps,
  doublyWalkSteps,
  extractListValues,
  insertListSteps,
  reverseListSteps,
  searchListSteps,
  traverseListSteps,
} from './linkedListSteps.js'

function expectValidLines(steps, topicId) {
  const keys = new Set(CODE_SNIPPETS.linkedList[topicId].cpp.lines.map((l) => l.key))
  for (const step of steps) {
    expect(keys.has(step.line)).toBe(true)
    expect(typeof step.note).toBe('string')
    expect(step.note.length).toBeGreaterThan(0)
    expect(Array.isArray(step.nodes)).toBe(true)
  }
}

describe('traverseListSteps', () => {
  it('handles empty, one-node, and multi-node lists without mutating input', () => {
    const empty = traverseListSteps([])
    expectValidLines(empty, 'traversal')
    expectValidLines(empty, 'singly')
    expect(empty.at(-1).headId).toBeNull()

    const single = traverseListSteps([42])
    expectValidLines(single, 'traversal')
    expect(single.at(-1).nodes).toHaveLength(1)

    const src = [10, 20, 30]
    const steps = traverseListSteps(src)
    expect(src).toEqual([10, 20, 30])
    expectValidLines(steps, 'traversal')
    expect(steps.filter((s) => s.line === 'trav-print')).toHaveLength(3)
  })
})

describe('doubly list steps', () => {
  it('builds and walks forward and backward cleanly', () => {
    const src = [10, 20, 30]
    const demo = doublyDemoBuildAndWalkSteps(src)
    expect(src).toEqual([10, 20, 30])
    expectValidLines(demo, 'doubly')

    const fwd = doublyWalkSteps(src, 'forward')
    const bwd = doublyWalkSteps(src, 'backward')
    const emptyFwd = doublyWalkSteps([], 'forward')
    const singleBwd = doublyWalkSteps([9], 'backward')

    expectValidLines(fwd, 'doubly')
    expectValidLines(bwd, 'doubly')
    expectValidLines(emptyFwd, 'doubly')
    expectValidLines(singleBwd, 'doubly')

    expect(fwd.filter((s) => s.line === 'd-fwd-print').map((s) => s.statusTag.text)).toEqual([
      'Forward: 10',
      'Forward: 10 20',
      'Forward: 10 20 30',
    ])
    expect(bwd.filter((s) => s.line === 'd-bwd-print').map((s) => s.statusTag.text)).toEqual([
      'Backward: 30',
      'Backward: 30 20',
      'Backward: 30 20 10',
    ])
  })
})

describe('insertListSteps', () => {
  it('inserts at head, middle, tail, empty list, and rejects invalid positions', () => {
    const src = [10, 20, 30]

    const atHead = insertListSteps(src, 0, 5)
    expectValidLines(atHead, 'insertion')
    expect(extractListValues(atHead.at(-1).nodes, atHead.at(-1).headId)).toEqual([5, 10, 20, 30])

    const atMid = insertListSteps(src, 2, 25)
    expectValidLines(atMid, 'insertion')
    expect(extractListValues(atMid.at(-1).nodes, atMid.at(-1).headId)).toEqual([10, 20, 25, 30])

    const atTail = insertListSteps(src, 3, 40)
    expectValidLines(atTail, 'insertion')
    expect(extractListValues(atTail.at(-1).nodes, atTail.at(-1).headId)).toEqual([10, 20, 30, 40])

    const onEmpty = insertListSteps([], 0, 99)
    expectValidLines(onEmpty, 'insertion')
    expect(extractListValues(onEmpty.at(-1).nodes, onEmpty.at(-1).headId)).toEqual([99])

    const neg = insertListSteps(src, -1, 5)
    const oob = insertListSteps(src, 5, 5)
    expectValidLines(neg, 'insertion')
    expectValidLines(oob, 'insertion')
    expect(neg.at(-1).resultValue).toBe(false)
    expect(oob.at(-1).resultValue).toBe(false)
    expect(src).toEqual([10, 20, 30])
  })
})

describe('deleteListSteps', () => {
  it('deletes head, middle, tail, single node, empty list, and invalid positions', () => {
    const src = [10, 20, 30]

    const delHead = deleteListSteps(src, 0)
    expectValidLines(delHead, 'deletion')
    expect(extractListValues(delHead.at(-1).nodes, delHead.at(-1).headId)).toEqual([20, 30])

    const delMid = deleteListSteps(src, 1)
    expectValidLines(delMid, 'deletion')
    expect(extractListValues(delMid.at(-1).nodes, delMid.at(-1).headId)).toEqual([10, 30])

    const delTail = deleteListSteps(src, 2)
    expectValidLines(delTail, 'deletion')
    expect(extractListValues(delTail.at(-1).nodes, delTail.at(-1).headId)).toEqual([10, 20])

    const delSingle = deleteListSteps([7], 0)
    expectValidLines(delSingle, 'deletion')
    expect(delSingle.at(-1).headId).toBeNull()
    expect(delSingle.at(-1).nodes).toEqual([])

    const delEmpty = deleteListSteps([], 0)
    const delOob = deleteListSteps(src, 3)
    expectValidLines(delEmpty, 'deletion')
    expectValidLines(delOob, 'deletion')
    expect(delEmpty.at(-1).resultValue).toBe(false)
    expect(delOob.at(-1).resultValue).toBe(false)
    expect(src).toEqual([10, 20, 30])
  })
})

describe('searchListSteps', () => {
  it('finds first occurrence on duplicates, handles absent, single, and empty lists', () => {
    const dupes = searchListSteps([10, 30, 30, 40], 30)
    expectValidLines(dupes, 'searching')
    expect(dupes.at(-1).resultValue).toBe(1)

    const absent = searchListSteps([10, 20, 30], 99)
    expectValidLines(absent, 'searching')
    expect(absent.at(-1).resultValue).toBe(-1)

    const empty = searchListSteps([], 10)
    expectValidLines(empty, 'searching')
    expect(empty.at(-1).resultValue).toBe(-1)

    const single = searchListSteps([10], 10)
    expectValidLines(single, 'searching')
    expect(single.at(-1).resultValue).toBe(0)
  })
})

describe('reverseListSteps', () => {
  it('reverses pointers with stable node ids and handles empty/single lists', () => {
    const src = [10, 20, 30]
    const steps = reverseListSteps(src)
    expect(src).toEqual([10, 20, 30])
    expectValidLines(steps, 'reverse')

    const initialIds = steps[0].nodes.map((n) => n.id)
    const finalStep = steps.at(-1)
    expect(finalStep.nodes.map((n) => n.id)).toEqual(initialIds)
    expect(extractListValues(finalStep.nodes, finalStep.headId)).toEqual([30, 20, 10])

    const single = reverseListSteps([5])
    expectValidLines(single, 'reverse')
    expect(extractListValues(single.at(-1).nodes, single.at(-1).headId)).toEqual([5])

    const empty = reverseListSteps([])
    expectValidLines(empty, 'reverse')
    expect(empty.at(-1).headId).toBeNull()
  })
})
