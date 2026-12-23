export const QUEUE_CAPACITY = 5

export function createLinearQueueState(values = [], capacity = QUEUE_CAPACITY) {
  const arr = [...values].slice(0, capacity)
  const data = Array.from({ length: capacity }, (_, i) =>
    i < arr.length ? arr[i] : null,
  )
  return {
    data,
    front: 0,
    rear: arr.length - 1,
    capacity,
  }
}

export function createCircularQueueState(values = [], capacity = QUEUE_CAPACITY) {
  const arr = [...values].slice(0, capacity)
  const data = Array.from({ length: capacity }, (_, i) =>
    i < arr.length ? arr[i] : null,
  )
  return {
    data,
    front: 0,
    count: arr.length,
    capacity,
  }
}

function normalizeLinearState(input, capacity = QUEUE_CAPACITY) {
  if (Array.isArray(input)) {
    return createLinearQueueState(input, capacity)
  }
  return {
    data: [...input.data],
    front: input.front,
    rear: input.rear,
    capacity: input.capacity ?? capacity,
  }
}

function normalizeCircularState(input, capacity = QUEUE_CAPACITY) {
  if (Array.isArray(input)) {
    return createCircularQueueState(input, capacity)
  }
  return {
    data: [...input.data],
    front: input.front,
    count: input.count,
    capacity: input.capacity ?? capacity,
  }
}

export function getLinearQueueValues(state) {
  if (state.front > state.rear) return []
  return state.data.slice(state.front, state.rear + 1)
}

export function getCircularQueueValues(state) {
  const values = []
  for (let k = 0; k < state.count; k += 1) {
    values.push(state.data[(state.front + k) % state.capacity])
  }
  return values
}

function buildLinearPointerLabels(front, rear, capacity, extra = {}) {
  const map = new Map()
  const add = (idx, text) => {
    if (idx < 0 || idx >= capacity) return
    const list = map.get(idx) ?? []
    list.push(text)
    map.set(idx, list)
  }
  if (front <= rear) {
    add(front, 'FRONT')
    add(rear, 'REAR')
  }
  for (const [key, val] of Object.entries(extra)) {
    add(Number(key), val)
  }
  const labels = {}
  for (const [idx, items] of map.entries()) {
    labels[idx] = items.join(' · ')
  }
  return labels
}

function buildLinearBaseHighlights(state) {
  const highlights = {}
  const labels = {}
  for (let idx = 0; idx < state.front; idx += 1) {
    if (idx <= state.rear) {
      highlights[idx] = 'out'
      labels[idx] = 'dequeued'
    }
  }
  return { highlights, labels }
}

function createLinearStep({
  state,
  highlights = {},
  labels = {},
  statusTag = null,
  note,
  line,
  resultValue = null,
  showCircularLink = false,
}) {
  const empty = state.front > state.rear
  const size = empty ? 0 : state.rear - state.front + 1
  const base = buildLinearBaseHighlights(state)
  const mergedHighlights = { ...base.highlights, ...highlights }
  const ptrLabels = buildLinearPointerLabels(
    state.front,
    state.rear,
    state.capacity,
    { ...base.labels, ...labels },
  )

  return {
    array: [...state.data],
    size,
    front: state.front,
    rear: state.rear,
    count: size,
    capacity: state.capacity,
    isCircular: false,
    highlights: mergedHighlights,
    labels: ptrLabels,
    statusTag: statusTag ? { ...statusTag } : null,
    note,
    line,
    resultValue,
    showCircularLink,
    state: {
      data: [...state.data],
      front: state.front,
      rear: state.rear,
      capacity: state.capacity,
    },
  }
}

export function linearEnqueueSteps(input, value, capacity = QUEUE_CAPACITY) {
  const state = normalizeLinearState(input, capacity)
  const steps = []

  steps.push(
    createLinearStep({
      state,
      highlights: state.front <= state.rear ? { [state.rear]: 'active' } : {},
      note: `Call enqueue(${value}). front = ${state.front}, rear = ${state.rear}.`,
      line: 'enqueue-sig',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: state.rear >= 0 ? { [state.rear]: 'compare' } : {},
      note: `Check if (isFull()) before inserting ${value}.`,
      line: 'enqueue-check',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: state.rear >= 0 ? { [state.rear]: 'compare' } : {},
      note: 'Call isFull() helper.',
      line: 'isFull-sig',
    }),
  )

  const full = state.rear === state.capacity - 1
  const hasFreeFront = full && state.front > 0

  steps.push(
    createLinearStep({
      state,
      highlights:
        state.rear >= 0 ? { [state.rear]: full ? 'shift' : 'compare' } : {},
      statusTag: full
        ? { tone: 'rose', text: 'Queue overflow' }
        : { tone: 'amber', text: 'isFull -> false' },
      note: full
        ? hasFreeFront
          ? `isFull() checks rear == CAPACITY - 1 (${state.rear} == ${state.capacity - 1}) -> true, even though ${state.front} front slot(s) are free because linear queues do not wrap around.`
          : `isFull() checks rear == CAPACITY - 1 (${state.rear} == ${state.capacity - 1}) -> true.`
        : `isFull() checks rear == CAPACITY - 1 (${state.rear} == ${state.capacity - 1}) -> false.`,
      line: 'isFull-body',
      showCircularLink: hasFreeFront,
    }),
  )

  if (full) {
    steps.push(
      createLinearStep({
        state,
        highlights: { [state.capacity - 1]: 'shift' },
        labels: { [state.capacity - 1]: 'overflow' },
        statusTag: { tone: 'rose', text: 'Queue overflow' },
        note: hasFreeFront
          ? `Queue overflow: rear reached index ${state.capacity - 1}. Dequeued front slots cannot be reused until the queue empties (or use a Circular Queue).`
          : `Queue overflow: rear reached CAPACITY - 1 (${state.capacity - 1}). enqueue(${value}) returns false.`,
        line: 'enqueue-check',
        showCircularLink: hasFreeFront,
      }),
    )
    return steps
  }

  state.rear += 1
  state.data[state.rear] = value

  steps.push(
    createLinearStep({
      state,
      highlights: { [state.rear]: 'active' },
      labels: { [state.rear]: 'new' },
      statusTag: { tone: 'cobalt', text: `Enqueued ${value}` },
      note: `Increment rear to ${state.rear} and store ${value} in data[${state.rear}].`,
      line: 'enqueue-write',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: { [state.rear]: 'done' },
      statusTag: { tone: 'emerald', text: `Enqueued ${value}` },
      note: `Enqueue complete: ${value} added at REAR (index ${state.rear}). Returning true.`,
      line: 'enqueue-return',
    }),
  )

  return steps
}

export function linearDequeueSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeLinearState(input, capacity)
  const steps = []

  steps.push(
    createLinearStep({
      state,
      highlights: state.front <= state.rear ? { [state.front]: 'active' } : {},
      note: `Call dequeue(removed). front = ${state.front}, rear = ${state.rear}.`,
      line: 'dequeue-sig',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: state.front <= state.rear ? { [state.front]: 'compare' } : {},
      note: 'Check if (isEmpty()) before removing from FRONT.',
      line: 'dequeue-check',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: state.front <= state.rear ? { [state.front]: 'compare' } : {},
      note: 'Call isEmpty() helper.',
      line: 'isEmpty-sig',
    }),
  )

  const empty = state.front > state.rear
  steps.push(
    createLinearStep({
      state,
      highlights: state.front <= state.rear ? { [state.front]: 'compare' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Queue underflow' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? `isEmpty() checks front > rear (${state.front} > ${state.rear}) -> true.`
        : `isEmpty() checks front > rear (${state.front} > ${state.rear}) -> false.`,
      line: 'isEmpty-body',
    }),
  )

  if (empty) {
    steps.push(
      createLinearStep({
        state,
        statusTag: { tone: 'rose', text: 'Queue underflow' },
        note: 'Queue underflow: queue is empty (front > rear). dequeue() returns false.',
        line: 'dequeue-check',
      }),
    )
    return steps
  }

  const removedIdx = state.front
  const removed = state.data[removedIdx]
  state.data[removedIdx] = null
  state.front += 1

  steps.push(
    createLinearStep({
      state,
      highlights: { [removedIdx]: 'shift' },
      labels: { [removedIdx]: 'removed' },
      statusTag: { tone: 'rose', text: `Dequeued ${removed}` },
      note: `Read removed = data[${removedIdx}] (${removed}) and advance front to ${state.front}. Note that slot [${removedIdx}] stays unused in a linear queue.`,
      line: 'dequeue-read',
      resultValue: removed,
    }),
  )

  const becameEmpty = state.front > state.rear
  if (becameEmpty) {
    state.front = 0
    state.rear = -1
    state.data = Array(state.capacity).fill(null)

    steps.push(
      createLinearStep({
        state,
        statusTag: { tone: 'cobalt', text: 'Pointers reset' },
        note: 'Queue is now empty (front > rear): reset front = 0 and rear = -1 so all slots are reusable.',
        line: 'dequeue-reset',
        resultValue: removed,
      }),
    )
  } else {
    steps.push(
      createLinearStep({
        state,
        highlights: { [state.front]: 'compare' },
        note: `Check if (isEmpty()): front (${state.front}) <= rear (${state.rear}), so pointers do not reset.`,
        line: 'dequeue-reset',
        resultValue: removed,
      }),
    )
  }

  steps.push(
    createLinearStep({
      state,
      highlights: state.front <= state.rear ? { [state.front]: 'done' } : {},
      statusTag: { tone: 'emerald', text: `Dequeued ${removed}` },
      note: becameEmpty
        ? `Dequeued ${removed}. Queue is empty and reset (front = 0, rear = -1). Returning true.`
        : `Dequeued ${removed}. New FRONT is index ${state.front} (${state.data[state.front]}). Returning true.`,
      line: 'dequeue-return',
      resultValue: removed,
    }),
  )

  return steps
}

export function linearPeekFrontSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeLinearState(input, capacity)
  const steps = []
  const empty = state.front > state.rear

  steps.push(
    createLinearStep({
      state,
      highlights: !empty ? { [state.front]: 'active' } : {},
      note: `Call peekFront(value). front = ${state.front}, rear = ${state.rear}.`,
      line: 'peek-sig',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: !empty ? { [state.front]: 'compare' } : {},
      note: 'Check if (isEmpty()) before reading FRONT.',
      line: 'peek-check',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: !empty ? { [state.front]: 'compare' } : {},
      note: 'Call isEmpty() helper.',
      line: 'isEmpty-sig',
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: !empty ? { [state.front]: 'compare' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Queue is empty' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? `isEmpty() checks front > rear (${state.front} > ${state.rear}) -> true.`
        : `isEmpty() checks front > rear (${state.front} > ${state.rear}) -> false.`,
      line: 'isEmpty-body',
    }),
  )

  if (empty) {
    steps.push(
      createLinearStep({
        state,
        statusTag: { tone: 'rose', text: 'Queue is empty' },
        note: 'Queue is empty (front > rear). Nothing at FRONT to read; returning false.',
        line: 'peek-check',
      }),
    )
    return steps
  }

  const val = state.data[state.front]
  steps.push(
    createLinearStep({
      state,
      highlights: { [state.front]: 'active' },
      labels: { [state.front]: 'read' },
      statusTag: { tone: 'cobalt', text: `FRONT = ${val}` },
      note: `Read value = data[${state.front}] (${val}) without moving front or rear.`,
      line: 'peek-read',
      resultValue: val,
    }),
  )

  steps.push(
    createLinearStep({
      state,
      highlights: { [state.front]: 'done' },
      statusTag: { tone: 'emerald', text: `Peek: ${val}` },
      note: `Peek complete: FRONT value is ${val}. Queue unchanged. Returning true.`,
      line: 'peek-return',
      resultValue: val,
    }),
  )

  return steps
}

export function linearIsEmptySteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeLinearState(input, capacity)
  const empty = state.front > state.rear

  return [
    createLinearStep({
      state,
      highlights: !empty ? { [state.front]: 'active' } : {},
      note: `Call isEmpty() with front = ${state.front}, rear = ${state.rear}.`,
      line: 'isEmpty-sig',
    }),
    createLinearStep({
      state,
      highlights: !empty ? { [state.front]: 'compare' } : {},
      statusTag: empty
        ? { tone: 'emerald', text: 'isEmpty -> true' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? `front > rear is true (${state.front} > ${state.rear}). Queue is empty; returning true.`
        : `front > rear is false (${state.front} <= ${state.rear}). Queue has ${state.rear - state.front + 1} item(s); returning false.`,
      line: 'isEmpty-body',
      resultValue: empty,
    }),
  ]
}

export function linearIsFullSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeLinearState(input, capacity)
  const full = state.rear === state.capacity - 1
  const hasFreeFront = full && state.front > 0

  return [
    createLinearStep({
      state,
      highlights: state.rear >= 0 ? { [state.rear]: 'active' } : {},
      note: `Call isFull() with rear = ${state.rear}, CAPACITY = ${state.capacity}.`,
      line: 'isFull-sig',
    }),
    createLinearStep({
      state,
      highlights: state.rear >= 0 ? { [state.rear]: full ? 'done' : 'compare' } : {},
      statusTag: full
        ? { tone: 'emerald', text: 'isFull -> true' }
        : { tone: 'amber', text: 'isFull -> false' },
      note: full
        ? hasFreeFront
          ? `rear == CAPACITY - 1 is true (${state.rear} == ${state.capacity - 1}). Linear queue reports full even though ${state.front} front slot(s) are free.`
          : `rear == CAPACITY - 1 is true (${state.rear} == ${state.capacity - 1}). Queue is full; returning true.`
        : `rear == CAPACITY - 1 is false (rear = ${state.rear} != ${state.capacity - 1}). Returning false.`,
      line: 'isFull-body',
      resultValue: full,
      showCircularLink: hasFreeFront,
    }),
  ]
}

function buildCircularPointerLabels(state, extra = {}) {
  const map = new Map()
  const add = (idx, text) => {
    if (idx < 0 || idx >= state.capacity) return
    const list = map.get(idx) ?? []
    list.push(text)
    map.set(idx, list)
  }
  if (state.count > 0) {
    const rearIdx = (state.front + state.count - 1) % state.capacity
    add(state.front, 'FRONT')
    add(rearIdx, 'REAR')
  }
  for (const [key, val] of Object.entries(extra)) {
    add(Number(key), val)
  }
  const labels = {}
  for (const [idx, items] of map.entries()) {
    labels[idx] = items.join(' · ')
  }
  return labels
}

function createCircularStep({
  state,
  highlights = {},
  labels = {},
  statusTag = null,
  note,
  line,
  resultValue = null,
  wrappedTo = null,
}) {
  const rearIdx =
    state.count > 0 ? (state.front + state.count - 1) % state.capacity : -1
  return {
    array: [...state.data],
    size: state.count,
    front: state.front,
    rear: rearIdx,
    count: state.count,
    capacity: state.capacity,
    isCircular: true,
    wrappedTo,
    highlights: { ...highlights },
    labels: buildCircularPointerLabels(state, labels),
    statusTag: statusTag ? { ...statusTag } : null,
    note,
    line,
    resultValue,
    showCircularLink: false,
    state: {
      data: [...state.data],
      front: state.front,
      count: state.count,
      capacity: state.capacity,
    },
  }
}

export function circularEnqueueSteps(input, value, capacity = QUEUE_CAPACITY) {
  const state = normalizeCircularState(input, capacity)
  const steps = []

  steps.push(
    createCircularStep({
      state,
      note: `Call CircularQueue::enqueue(${value}). front = ${state.front}, count = ${state.count}.`,
      line: 'enqueue-sig',
    }),
  )

  steps.push(
    createCircularStep({
      state,
      note: `Check if (isFull()) before inserting ${value}.`,
      line: 'enqueue-check',
    }),
  )

  steps.push(
    createCircularStep({
      state,
      note: 'Call CircularQueue::isFull() helper.',
      line: 'isFull-sig',
    }),
  )

  const full = state.count === state.capacity
  steps.push(
    createCircularStep({
      state,
      statusTag: full
        ? { tone: 'rose', text: 'Queue overflow' }
        : { tone: 'amber', text: 'isFull -> false' },
      note: full
        ? `isFull() checks count == CAPACITY (${state.count} == ${state.capacity}) -> true.`
        : `isFull() checks count == CAPACITY (${state.count} == ${state.capacity}) -> false.`,
      line: 'isFull-body',
    }),
  )

  if (full) {
    steps.push(
      createCircularStep({
        state,
        statusTag: { tone: 'rose', text: 'Queue overflow' },
        note: `Queue overflow: all ${state.capacity} slots in the ring buffer are occupied. Returning false.`,
        line: 'enqueue-check',
      }),
    )
    return steps
  }

  const nextRear = (state.front + state.count) % state.capacity
  const didWrap = state.front + state.count >= state.capacity

  steps.push(
    createCircularStep({
      state,
      highlights: { [nextRear]: 'compare' },
      labels: { [nextRear]: 'target rear' },
      wrappedTo: didWrap ? nextRear : null,
      note: didWrap
        ? `Compute rear = (${state.front} + ${state.count}) % ${state.capacity} = ${nextRear} (wraps around to freed front slot!).`
        : `Compute rear = (${state.front} + ${state.count}) % ${state.capacity} = ${nextRear}.`,
      line: 'enqueue-rear',
    }),
  )

  state.data[nextRear] = value
  steps.push(
    createCircularStep({
      state,
      highlights: { [nextRear]: 'active' },
      labels: { [nextRear]: 'write' },
      wrappedTo: didWrap ? nextRear : null,
      note: `Write data[${nextRear}] = ${value}.`,
      line: 'enqueue-write',
    }),
  )

  state.count += 1
  steps.push(
    createCircularStep({
      state,
      highlights: { [nextRear]: 'active' },
      statusTag: { tone: 'cobalt', text: `count = ${state.count}` },
      wrappedTo: didWrap ? nextRear : null,
      note: `Increment count to ${state.count}.`,
      line: 'enqueue-count',
    }),
  )

  steps.push(
    createCircularStep({
      state,
      highlights: { [nextRear]: 'done' },
      statusTag: { tone: 'emerald', text: `Enqueued ${value}` },
      wrappedTo: didWrap ? nextRear : null,
      note: didWrap
        ? `Enqueued ${value} at wrapped REAR index ${nextRear}. Returning true.`
        : `Enqueued ${value} at REAR index ${nextRear}. Returning true.`,
      line: 'enqueue-return',
    }),
  )

  return steps
}

export function circularDequeueSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeCircularState(input, capacity)
  const steps = []

  steps.push(
    createCircularStep({
      state,
      highlights: state.count > 0 ? { [state.front]: 'active' } : {},
      note: `Call CircularQueue::dequeue(removed). front = ${state.front}, count = ${state.count}.`,
      line: 'dequeue-sig',
    }),
  )

  steps.push(
    createCircularStep({
      state,
      highlights: state.count > 0 ? { [state.front]: 'compare' } : {},
      note: 'Check if (isEmpty()) before removing from FRONT.',
      line: 'dequeue-check',
    }),
  )

  steps.push(
    createCircularStep({
      state,
      highlights: state.count > 0 ? { [state.front]: 'compare' } : {},
      note: 'Call CircularQueue::isEmpty() helper.',
      line: 'isEmpty-sig',
    }),
  )

  const empty = state.count === 0
  steps.push(
    createCircularStep({
      state,
      highlights: state.count > 0 ? { [state.front]: 'compare' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Queue underflow' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? 'isEmpty() checks count == 0 (0 == 0) -> true.'
        : `isEmpty() checks count == 0 (${state.count} == 0) -> false.`,
      line: 'isEmpty-body',
    }),
  )

  if (empty) {
    steps.push(
      createCircularStep({
        state,
        statusTag: { tone: 'rose', text: 'Queue underflow' },
        note: 'Queue underflow: circular queue is empty (count == 0). Returning false.',
        line: 'dequeue-check',
      }),
    )
    return steps
  }

  const removedIdx = state.front
  const removed = state.data[removedIdx]
  steps.push(
    createCircularStep({
      state,
      highlights: { [removedIdx]: 'shift' },
      labels: { [removedIdx]: 'removing' },
      statusTag: { tone: 'rose', text: `Dequeuing ${removed}` },
      note: `Read removed = data[${removedIdx}] (${removed}).`,
      line: 'dequeue-read',
      resultValue: removed,
    }),
  )

  state.data[removedIdx] = null
  const nextFront = (state.front + 1) % state.capacity
  const frontWrapped = state.front + 1 >= state.capacity
  state.front = nextFront

  steps.push(
    createCircularStep({
      state,
      highlights: { [removedIdx]: 'shift' },
      labels: { [removedIdx]: 'freed' },
      wrappedTo: frontWrapped ? nextFront : null,
      note: frontWrapped
        ? `Advance front = (${removedIdx} + 1) % ${state.capacity} = ${nextFront} (wrapped around).`
        : `Advance front = (${removedIdx} + 1) % ${state.capacity} = ${nextFront}.`,
      line: 'dequeue-front',
      resultValue: removed,
    }),
  )

  state.count -= 1
  steps.push(
    createCircularStep({
      state,
      highlights: state.count > 0 ? { [state.front]: 'done' } : {},
      note: `Decrement count to ${state.count}.`,
      line: 'dequeue-count',
      resultValue: removed,
    }),
  )

  steps.push(
    createCircularStep({
      state,
      highlights: state.count > 0 ? { [state.front]: 'done' } : {},
      statusTag: { tone: 'emerald', text: `Dequeued ${removed}` },
      note:
        state.count > 0
          ? `Dequeued ${removed}. FRONT is now index ${state.front} (${state.data[state.front]}), slot [${removedIdx}] is free for wrap-around.`
          : `Dequeued ${removed}. Circular queue is now empty (count = 0).`,
      line: 'dequeue-return',
      resultValue: removed,
    }),
  )

  return steps
}

export function createStdQueueState(values = [], capacity = QUEUE_CAPACITY) {
  const arr = [...values].slice(0, capacity)
  const data = Array.from({ length: capacity }, (_, i) =>
    i < arr.length ? arr[i] : null,
  )
  return {
    data,
    values: arr,
    size: arr.length,
    capacity,
  }
}

export function getStdQueueValues(input) {
  if (Array.isArray(input)) {
    return [...input]
  }
  if (Array.isArray(input?.values)) {
    return [...input.values]
  }
  return getLinearQueueValues(input)
}

function normalizeStdQueueState(input, capacity = QUEUE_CAPACITY) {
  if (Array.isArray(input)) {
    return createStdQueueState(input, capacity)
  }
  if (Array.isArray(input?.values)) {
    return createStdQueueState(input.values, input.capacity ?? capacity)
  }
  return createStdQueueState(getLinearQueueValues(input), input?.capacity ?? capacity)
}

function createStdQueueStep({
  state,
  highlights = {},
  labels = {},
  statusTag = null,
  note,
  line,
  resultValue = null,
}) {
  const size = state.values.length
  const front = size > 0 ? 0 : 0
  const rear = size > 0 ? size - 1 : -1
  const data = Array.from({ length: state.capacity }, (_, i) =>
    i < size ? state.values[i] : null,
  )
  return {
    array: data,
    size,
    front,
    rear,
    capacity: state.capacity,
    isCircular: false,
    isStdQueue: true,
    highlights: { ...highlights },
    labels: buildLinearPointerLabels(
      size > 0 ? 0 : 0,
      rear,
      state.capacity,
      labels,
    ),
    statusTag: statusTag ? { ...statusTag } : null,
    note,
    line,
    resultValue,
    showCircularLink: false,
    state: {
      data,
      values: [...state.values],
      size,
      capacity: state.capacity,
    },
  }
}

export function stdQueueEnqueueSteps(input, value, capacity = QUEUE_CAPACITY) {
  const state = normalizeStdQueueState(input, capacity)
  const steps = []

  steps.push(
    createStdQueueStep({
      state,
      note: `Call enqueue(q, ${value}). Current size is ${state.values.length}/${state.capacity}.`,
      line: 'enqueue-sig',
    }),
  )

  const full = state.values.length >= state.capacity
  steps.push(
    createStdQueueStep({
      state,
      highlights: full && state.values.length > 0 ? { [state.values.length - 1]: 'shift' } : {},
      statusTag: full
        ? { tone: 'rose', text: 'Queue overflow' }
        : { tone: 'amber', text: 'size < 5' },
      note: full
        ? `Queue overflow: AlgoPlay limit reached (q.size() == ${state.capacity}). Returning false.`
        : `AlgoPlay size check: q.size() == CAPACITY (${state.values.length} == ${state.capacity}) is false.`,
      line: 'enqueue-check',
    }),
  )

  if (full) {
    return steps
  }

  state.values.push(value)
  const newRear = state.values.length - 1
  steps.push(
    createStdQueueStep({
      state,
      highlights: { [newRear]: 'active' },
      labels: { [newRear]: 'new rear' },
      statusTag: { tone: 'cobalt', text: `Enqueuing ${value}` },
      note: `q.push(${value}) adds ${value} to the back of the queue (size ${state.values.length}/${state.capacity}).`,
      line: 'enqueue-write',
    }),
  )

  steps.push(
    createStdQueueStep({
      state,
      highlights: { [newRear]: 'done' },
      statusTag: { tone: 'emerald', text: `Enqueued ${value}` },
      note: `Enqueued ${value} at the back. Dequeued space in std::queue is always reusable. Returning true.`,
      line: 'enqueue-return',
    }),
  )

  return steps
}

export function stdQueueDequeueSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeStdQueueState(input, capacity)
  const steps = []

  steps.push(
    createStdQueueStep({
      state,
      highlights: state.values.length > 0 ? { 0: 'active' } : {},
      note: `Call dequeue(q, removed). Current size is ${state.values.length}/${state.capacity}.`,
      line: 'dequeue-sig',
    }),
  )

  const empty = state.values.length === 0
  steps.push(
    createStdQueueStep({
      state,
      highlights: !empty ? { 0: 'compare' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Queue underflow' }
        : { tone: 'amber', text: 'q.empty() -> false' },
      note: empty
        ? 'Queue underflow: q.empty() is true. Returning false.'
        : 'Check if (q.empty()): false, so queue has a front element.',
      line: 'dequeue-check',
    }),
  )

  if (empty) {
    return steps
  }

  const removed = state.values[0]
  steps.push(
    createStdQueueStep({
      state,
      highlights: { 0: 'compare' },
      labels: { 0: 'q.front()' },
      statusTag: { tone: 'cobalt', text: `Read ${removed}` },
      note: `Read removed = q.front() (${removed}). Note: q.front() reads without removing.`,
      line: 'dequeue-read',
      resultValue: removed,
    }),
  )

  state.values.shift()
  steps.push(
    createStdQueueStep({
      state,
      highlights: state.values.length > 0 ? { 0: 'shift' } : {},
      statusTag: { tone: 'rose', text: `Dequeued ${removed}` },
      note: `Call q.pop() to remove ${removed}, freeing room for future enqueues (size ${state.values.length}/${state.capacity}).`,
      line: 'dequeue-pop',
      resultValue: removed,
    }),
  )

  steps.push(
    createStdQueueStep({
      state,
      highlights: state.values.length > 0 ? { 0: 'done' } : {},
      statusTag: { tone: 'emerald', text: `Dequeued ${removed}` },
      note:
        state.values.length > 0
          ? `Dequeue complete: ${removed} removed; FRONT is now ${state.values[0]}. Returning true.`
          : `Dequeue complete: ${removed} removed; queue is now empty. Returning true.`,
      line: 'dequeue-return',
      resultValue: removed,
    }),
  )

  return steps
}

export function stdQueuePeekFrontSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeStdQueueState(input, capacity)
  const steps = []

  steps.push(
    createStdQueueStep({
      state,
      highlights: state.values.length > 0 ? { 0: 'active' } : {},
      note: `Call peekFront(q, value). Current size is ${state.values.length}/${state.capacity}.`,
      line: 'peek-sig',
    }),
  )

  const empty = state.values.length === 0
  steps.push(
    createStdQueueStep({
      state,
      highlights: !empty ? { 0: 'compare' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Queue is empty' }
        : { tone: 'amber', text: 'q.empty() -> false' },
      note: empty
        ? 'Queue is empty: q.empty() is true, so there is no front element. Returning false.'
        : 'Check if (q.empty()): false, so q.front() is valid.',
      line: 'peek-check',
    }),
  )

  if (empty) {
    return steps
  }

  const value = state.values[0]
  steps.push(
    createStdQueueStep({
      state,
      highlights: { 0: 'active' },
      labels: { 0: 'q.front()' },
      statusTag: { tone: 'cobalt', text: `FRONT = ${value}` },
      note: `Read value = q.front() (${value}). Queue remains unchanged.`,
      line: 'peek-read',
      resultValue: value,
    }),
  )

  steps.push(
    createStdQueueStep({
      state,
      highlights: { 0: 'done' },
      statusTag: { tone: 'emerald', text: `Front: ${value}` },
      note: `Peek complete: FRONT value is ${value}. Returning true.`,
      line: 'peek-return',
      resultValue: value,
    }),
  )

  return steps
}

export function stdQueueIsEmptySteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeStdQueueState(input, capacity)
  const empty = state.values.length === 0

  return [
    createStdQueueStep({
      state,
      highlights: !empty ? { 0: 'compare' } : {},
      statusTag: empty
        ? { tone: 'emerald', text: 'q.empty() -> true' }
        : { tone: 'amber', text: 'q.empty() -> false' },
      note: empty
        ? 'q.empty() returns true because queue size is 0.'
        : `q.empty() returns false because queue has ${state.values.length} item(s).`,
      line: 'isEmpty-fn',
      resultValue: empty,
    }),
  ]
}

export function stdQueueIsFullSteps(input, capacity = QUEUE_CAPACITY) {
  const state = normalizeStdQueueState(input, capacity)
  const full = state.values.length >= state.capacity

  return [
    createStdQueueStep({
      state,
      highlights: state.values.length > 0 ? { [state.values.length - 1]: full ? 'done' : 'compare' } : {},
      statusTag: full
        ? { tone: 'emerald', text: 'isFull -> true' }
        : { tone: 'amber', text: 'isFull -> false' },
      note: full
        ? `q.size() == CAPACITY (${state.values.length} == ${state.capacity}) is true (AlgoPlay visual limit).`
        : `q.size() == CAPACITY (${state.values.length} == ${state.capacity}) is false (${state.capacity - state.values.length} slot(s) free).`,
      line: 'isFull-fn',
      resultValue: full,
    }),
  ]
}

export function queueSequenceSteps(
  initialInput,
  actions = [],
  { circular = false, mode = 'manual', capacity = QUEUE_CAPACITY } = {},
) {
  const isStd = !circular && mode === 'std'
  let currentState = circular
    ? normalizeCircularState(initialInput, capacity)
    : isStd
      ? normalizeStdQueueState(initialInput, capacity)
      : normalizeLinearState(initialInput, capacity)
  const allSteps = []

  for (const action of actions) {
    let nextSteps = []
    if (circular) {
      if (action.type === 'enqueue') {
        nextSteps = circularEnqueueSteps(currentState, action.value, capacity)
      } else if (action.type === 'dequeue') {
        nextSteps = circularDequeueSteps(currentState, capacity)
      }
    } else if (isStd) {
      if (action.type === 'enqueue') {
        nextSteps = stdQueueEnqueueSteps(currentState, action.value, capacity)
      } else if (action.type === 'dequeue') {
        nextSteps = stdQueueDequeueSteps(currentState, capacity)
      } else if (action.type === 'peek') {
        nextSteps = stdQueuePeekFrontSteps(action.queue ?? currentState, capacity)
      } else if (action.type === 'isEmpty') {
        nextSteps = stdQueueIsEmptySteps(action.queue ?? currentState, capacity)
      } else if (action.type === 'isFull') {
        nextSteps = stdQueueIsFullSteps(action.queue ?? currentState, capacity)
      }
    } else if (action.type === 'enqueue') {
      nextSteps = linearEnqueueSteps(currentState, action.value, capacity)
    } else if (action.type === 'dequeue') {
      nextSteps = linearDequeueSteps(currentState, capacity)
    } else if (action.type === 'peek') {
      nextSteps = linearPeekFrontSteps(action.queue ?? currentState, capacity)
    } else if (action.type === 'isEmpty') {
      nextSteps = linearIsEmptySteps(action.queue ?? currentState, capacity)
    } else if (action.type === 'isFull') {
      nextSteps = linearIsFullSteps(action.queue ?? currentState, capacity)
    }

    if (nextSteps.length > 0) {
      allSteps.push(...nextSteps)
      currentState = nextSteps.at(-1).state
    }
  }

  return allSteps
}
