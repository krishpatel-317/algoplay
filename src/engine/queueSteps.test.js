import { describe, expect, it } from 'vitest'
import { CODE_SNIPPETS } from '../data/codeSnippets.js'
import {
  QUEUE_CAPACITY,
  circularDequeueSteps,
  circularEnqueueSteps,
  createCircularQueueState,
  createLinearQueueState,
  createStdQueueState,
  getCircularQueueValues,
  getLinearQueueValues,
  getStdQueueValues,
  linearDequeueSteps,
  linearEnqueueSteps,
  linearIsEmptySteps,
  linearIsFullSteps,
  linearPeekFrontSteps,
  queueSequenceSteps,
  stdQueueDequeueSteps,
  stdQueueEnqueueSteps,
  stdQueueIsEmptySteps,
  stdQueueIsFullSteps,
  stdQueuePeekFrontSteps,
} from './queueSteps.js'

function expectValidLines(steps, topicId) {
  const keys = new Set(CODE_SNIPPETS.queue[topicId].cpp.lines.map((l) => l.key))
  for (const step of steps) {
    expect(keys.has(step.line)).toBe(true)
    expect(typeof step.note).toBe('string')
    expect(step.note.length).toBeGreaterThan(0)
  }
}

describe('std::queue operations (normal queue pages)', () => {
  it('enqueues, dequeues, and frees room immediately after dequeuing from full', () => {
    const steps = queueSequenceSteps(
      [10, 20, 30, 40, 50],
      [{ type: 'dequeue' }, { type: 'enqueue', value: 60 }],
      { mode: 'std' },
    )
    expectValidLines(steps, 'enqueue-dequeue')
    expectValidLines(steps, 'single-ended')
    const finalState = steps.at(-1).state
    expect(getStdQueueValues(finalState)).toEqual([20, 30, 40, 50, 60])
    expect(steps.at(-1).isStdQueue).toBe(true)
    expect(steps.at(-1).showCircularLink).toBe(false)
  })

  it('reports overflow only when size == 5, plus underflow, peek, isEmpty, isFull', () => {
    const overflow = stdQueueEnqueueSteps(createStdQueueState([1, 2, 3, 4, 5]), 6)
    expectValidLines(overflow, 'enqueue-dequeue')
    expect(overflow.at(-1).statusTag?.text).toBe('Queue overflow')
    expect(overflow.at(-1).showCircularLink).toBe(false)

    const underflow = stdQueueDequeueSteps([])
    expectValidLines(underflow, 'enqueue-dequeue')
    expect(underflow.at(-1).statusTag?.text).toBe('Queue underflow')

    const peek = stdQueuePeekFrontSteps([10, 20, 30])
    expectValidLines(peek, 'peek-front')
    expect(peek.at(-1).resultValue).toBe(10)

    const emptyPeek = stdQueuePeekFrontSteps([])
    expectValidLines(emptyPeek, 'peek-front')
    expect(emptyPeek.at(-1).statusTag?.text).toBe('Queue is empty')

    const emptyCheck = stdQueueIsEmptySteps([])
    const nonEmptyCheck = stdQueueIsEmptySteps([10])
    expectValidLines(emptyCheck, 'is-empty')
    expectValidLines(nonEmptyCheck, 'is-empty')
    expect(emptyCheck.at(-1).resultValue).toBe(true)
    expect(nonEmptyCheck.at(-1).resultValue).toBe(false)

    const notFull = stdQueueIsFullSteps([1, 2, 3, 4])
    const full = stdQueueIsFullSteps([1, 2, 3, 4, 5])
    expectValidLines(notFull, 'is-full')
    expectValidLines(full, 'is-full')
    expect(notFull.at(-1).resultValue).toBe(false)
    expect(full.at(-1).resultValue).toBe(true)
  })
})

describe('LinearQueue operations (using-array page)', () => {
  it('enqueues and dequeues in strict FIFO order without mutating input array', () => {
    const initial = [10]
    const enq = linearEnqueueSteps(initial, 20)
    expect(initial).toEqual([10])
    expectValidLines(enq, 'using-array')
    expect(getLinearQueueValues(enq.at(-1).state)).toEqual([10, 20])

    const deq1 = linearDequeueSteps(enq.at(-1).state)
    expectValidLines(deq1, 'using-array')
    expect(deq1.at(-1).resultValue).toBe(10)
    expect(deq1.at(-1).state.front).toBe(1)
    expect(deq1.at(-1).state.rear).toBe(1)
    expect(getLinearQueueValues(deq1.at(-1).state)).toEqual([20])

    // Emptying resets front = 0, rear = -1
    const deq2 = linearDequeueSteps(deq1.at(-1).state)
    expectValidLines(deq2, 'using-array')
    expect(deq2.at(-1).resultValue).toBe(20)
    expect(deq2.at(-1).state.front).toBe(0)
    expect(deq2.at(-1).state.rear).toBe(-1)
    expect(getLinearQueueValues(deq2.at(-1).state)).toEqual([])
  })

  it('reports linear full even with free front slots and links to Circular Queue', () => {
    const state = {
      data: [null, null, 30, 40, 50],
      front: 2,
      rear: QUEUE_CAPACITY - 1,
      capacity: QUEUE_CAPACITY,
    }
    const enqOverflow = linearEnqueueSteps(state, 60)
    expectValidLines(enqOverflow, 'using-array')
    expect(enqOverflow.at(-1).statusTag?.text).toBe('Queue overflow')
    expect(enqOverflow.at(-1).showCircularLink).toBe(true)
    expect(enqOverflow.at(-1).note).toMatch(/Circular Queue/i)

    const fullCheck = linearIsFullSteps(state)
    expectValidLines(fullCheck, 'using-array')
    expect(fullCheck.at(-1).resultValue).toBe(true)
    expect(fullCheck.at(-1).showCircularLink).toBe(true)
  })

  it('handles underflow and peekFront without changing queue', () => {
    const emptyDeq = linearDequeueSteps([])
    expectValidLines(emptyDeq, 'using-array')
    expect(emptyDeq.at(-1).statusTag?.text).toBe('Queue underflow')

    const input = [10, 20, 30]
    const peek = linearPeekFrontSteps(input)
    expect(input).toEqual([10, 20, 30])
    expectValidLines(peek, 'using-array')
    expect(peek.at(-1).resultValue).toBe(10)
    expect(getLinearQueueValues(peek.at(-1).state)).toEqual([10, 20, 30])

    const emptyPeek = linearPeekFrontSteps([])
    expectValidLines(emptyPeek, 'using-array')
    expect(emptyPeek.at(-1).statusTag?.text).toBe('Queue is empty')
  })

  it('checks isEmpty and isFull accurately', () => {
    const emptyRes = linearIsEmptySteps([])
    const nonEmptyRes = linearIsEmptySteps([10])
    expectValidLines(emptyRes, 'using-array')
    expectValidLines(nonEmptyRes, 'using-array')
    expect(emptyRes.at(-1).resultValue).toBe(true)
    expect(nonEmptyRes.at(-1).resultValue).toBe(false)

    const notFull = linearIsFullSteps([1, 2, 3, 4])
    const full = linearIsFullSteps([1, 2, 3, 4, 5])
    expectValidLines(notFull, 'using-array')
    expectValidLines(full, 'using-array')
    expect(notFull.at(-1).resultValue).toBe(false)
    expect(full.at(-1).resultValue).toBe(true)
  })
})

describe('CircularQueue operations', () => {
  it('wraps rear around to index 0 after dequeuing from front', () => {
    const steps = queueSequenceSteps(
      createCircularQueueState([10, 20, 30, 40]),
      [
        { type: 'enqueue', value: 50 },
        { type: 'dequeue' },
        { type: 'dequeue' },
        { type: 'enqueue', value: 60 },
        { type: 'enqueue', value: 70 },
      ],
      { circular: true },
    )

    expectValidLines(steps, 'circular')
    const finalState = steps.at(-1).state
    expect(finalState.front).toBe(2)
    expect(finalState.count).toBe(5)
    expect(finalState.data).toEqual([60, 70, 30, 40, 50])
    expect(getCircularQueueValues(finalState)).toEqual([30, 40, 50, 60, 70])
  })

  it('handles circular overflow and underflow cleanly', () => {
    const full = createCircularQueueState([1, 2, 3, 4, 5])
    const overflow = circularEnqueueSteps(full, 99)
    expectValidLines(overflow, 'circular')
    expect(overflow.at(-1).statusTag?.text).toBe('Queue overflow')
    expect(overflow.at(-1).state.count).toBe(5)

    const empty = createCircularQueueState([])
    const underflow = circularDequeueSteps(empty)
    expectValidLines(underflow, 'circular')
    expect(underflow.at(-1).statusTag?.text).toBe('Queue underflow')
    expect(underflow.at(-1).state.count).toBe(0)
  })

  it('keeps initial array unmutated when creating linear state', () => {
    const src = [5, 10, 15]
    const st = createLinearQueueState(src)
    expect(src).toEqual([5, 10, 15])
    expect(st.data).toEqual([5, 10, 15, null, null])
  })
})
