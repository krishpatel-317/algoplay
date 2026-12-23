export const STACK_CAPACITY = 5

function createStackStep({
  stack,
  capacity = STACK_CAPACITY,
  highlights = {},
  labels = {},
  statusTag = null,
  note,
  line,
  resultValue = null,
}) {
  return {
    array: [...stack],
    size: stack.length,
    top: stack.length - 1,
    capacity,
    highlights: { ...highlights },
    labels: { ...labels },
    statusTag: statusTag ? { ...statusTag } : null,
    note,
    line,
    resultValue,
  }
}

export function pushSteps(inputStack, value, capacity = STACK_CAPACITY) {
  const s = [...inputStack]
  const steps = []
  const topIdx = s.length - 1

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: `Call push(${value}). Current top = ${topIdx} (size ${s.length}/${capacity}).`,
      line: 'push-sig',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP · check' } : {},
      note: `Check if (isFull()) before pushing ${value}.`,
      line: 'push-check',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: 'Call isFull() helper.',
      line: 'isFull-sig',
    }),
  )

  const full = s.length >= capacity
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: full ? 'shift' : 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: full ? 'TOP · full' : 'TOP' } : {},
      statusTag: full
        ? { tone: 'rose', text: 'Stack overflow' }
        : { tone: 'amber', text: 'isFull -> false' },
      note: full
        ? `isFull() evaluates top == CAPACITY - 1 (${topIdx} == ${capacity - 1}) -> true.`
        : `isFull() evaluates top == CAPACITY - 1 (${topIdx} == ${capacity - 1}) -> false.`,
      line: 'isFull-body',
    }),
  )

  if (full) {
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: { [capacity - 1]: 'shift' },
        labels: { [capacity - 1]: 'TOP · overflow' },
        statusTag: { tone: 'rose', text: 'Stack overflow' },
        note: `Stack overflow: stack is already at capacity (${capacity}). push(${value}) returns false.`,
        line: 'push-check',
      }),
    )
    return steps
  }

  s.push(value)
  const newTop = s.length - 1
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: { [newTop]: 'active' },
      labels: { [newTop]: 'TOP · new' },
      statusTag: { tone: 'cobalt', text: `Pushing ${value}` },
      note: `Increment top to ${newTop} and write ${value} into data[${newTop}].`,
      line: 'push-write',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: { [newTop]: 'done' },
      labels: { [newTop]: 'TOP' },
      statusTag: { tone: 'emerald', text: `Pushed ${value}` },
      note: `Push complete: ${value} is now at TOP (index ${newTop}). Returning true.`,
      line: 'push-return',
    }),
  )

  return steps
}

export function popSteps(inputStack, capacity = STACK_CAPACITY) {
  const s = [...inputStack]
  const steps = []
  const topIdx = s.length - 1

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: `Call pop(removed). Current top = ${topIdx}.`,
      line: 'pop-sig',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP · check' } : {},
      note: 'Check if (isEmpty()) before popping.',
      line: 'pop-check',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: 'Call isEmpty() helper.',
      line: 'isEmpty-sig',
    }),
  )

  const empty = s.length === 0
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Stack underflow' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? 'isEmpty() evaluates top == -1 (-1 == -1) -> true.'
        : `isEmpty() evaluates top == -1 (${topIdx} == -1) -> false.`,
      line: 'isEmpty-body',
    }),
  )

  if (empty) {
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        statusTag: { tone: 'rose', text: 'Stack underflow' },
        note: 'Stack underflow: stack is empty (top == -1). pop() returns false.',
        line: 'pop-check',
      }),
    )
    return steps
  }

  const removed = s[topIdx]
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: { [topIdx]: 'shift' },
      labels: { [topIdx]: 'removing' },
      statusTag: { tone: 'rose', text: `Popping ${removed}` },
      note: `Read removed = data[${topIdx}] (${removed}) and decrement top to ${topIdx - 1}.`,
      line: 'pop-read',
      resultValue: removed,
    }),
  )

  s.pop()
  const newTop = s.length - 1
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: newTop >= 0 ? { [newTop]: 'done' } : {},
      labels: newTop >= 0 ? { [newTop]: 'TOP' } : {},
      statusTag: { tone: 'emerald', text: `Popped ${removed}` },
      note:
        newTop >= 0
          ? `Popped ${removed}. TOP moved down to index ${newTop} (${s[newTop]}). Returning true.`
          : `Popped ${removed}. Stack is now empty (top = -1). Returning true.`,
      line: 'pop-return',
      resultValue: removed,
    }),
  )

  return steps
}

export function peekSteps(inputStack, capacity = STACK_CAPACITY) {
  const s = [...inputStack]
  const steps = []
  const topIdx = s.length - 1

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: `Call peek(value). Current top = ${topIdx}.`,
      line: 'peek-sig',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP · check' } : {},
      note: 'Check if (isEmpty()) before reading TOP.',
      line: 'peek-check',
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: 'Call isEmpty() helper.',
      line: 'isEmpty-sig',
    }),
  )

  const empty = s.length === 0
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      statusTag: empty
        ? { tone: 'rose', text: 'Stack is empty' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? 'isEmpty() evaluates top == -1 (-1 == -1) -> true.'
        : `isEmpty() evaluates top == -1 (${topIdx} == -1) -> false.`,
      line: 'isEmpty-body',
    }),
  )

  if (empty) {
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        statusTag: { tone: 'rose', text: 'Stack is empty' },
        note: 'Stack is empty (top == -1). Nothing at TOP to read; returning false.',
        line: 'peek-check',
      }),
    )
    return steps
  }

  const value = s[topIdx]
  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: { [topIdx]: 'active' },
      labels: { [topIdx]: 'TOP · read' },
      statusTag: { tone: 'cobalt', text: `TOP = ${value}` },
      note: `Read value = data[${topIdx}] (${value}). Stack and top remain unchanged.`,
      line: 'peek-read',
      resultValue: value,
    }),
  )

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: { [topIdx]: 'done' },
      labels: { [topIdx]: `TOP = ${value}` },
      statusTag: { tone: 'emerald', text: `Peek: ${value}` },
      note: `Peek complete: TOP value is ${value}. Stack unchanged (size ${s.length}). Returning true.`,
      line: 'peek-return',
      resultValue: value,
    }),
  )

  return steps
}

export function isEmptySteps(inputStack, capacity = STACK_CAPACITY) {
  const s = [...inputStack]
  const topIdx = s.length - 1
  const empty = topIdx === -1

  return [
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: `Call isEmpty() on stack with top = ${topIdx} (size ${s.length}/${capacity}).`,
      line: 'isEmpty-sig',
    }),
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      statusTag: empty
        ? { tone: 'emerald', text: 'isEmpty -> true' }
        : { tone: 'amber', text: 'isEmpty -> false' },
      note: empty
        ? 'top == -1 is true (-1 == -1). Stack is empty; returning true.'
        : `top == -1 is false (top = ${topIdx}). Stack has ${s.length} item(s); returning false.`,
      line: 'isEmpty-body',
      resultValue: empty,
    }),
  ]
}

export function isFullSteps(inputStack, capacity = STACK_CAPACITY) {
  const s = [...inputStack]
  const topIdx = s.length - 1
  const full = topIdx === capacity - 1

  return [
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: `Call isFull() on stack with top = ${topIdx}, CAPACITY = ${capacity}.`,
      line: 'isFull-sig',
    }),
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: full ? 'done' : 'compare' } : {},
      labels: topIdx >= 0 ? { [topIdx]: full ? 'TOP · full' : 'TOP' } : {},
      statusTag: full
        ? { tone: 'emerald', text: 'isFull -> true' }
        : { tone: 'amber', text: 'isFull -> false' },
      note: full
        ? `top == CAPACITY - 1 is true (${topIdx} == ${capacity - 1}). Stack is full; returning true.`
        : `top == CAPACITY - 1 is false (top = ${topIdx} != ${capacity - 1}). ${capacity - s.length} slot(s) available; returning false.`,
      line: 'isFull-body',
      resultValue: full,
    }),
  ]
}

export function stackSequenceSteps(
  initialStack,
  actions = [],
  capacity = STACK_CAPACITY,
) {
  let current = [...initialStack]
  const allSteps = []

  for (const action of actions) {
    let nextSteps = []
    if (action.type === 'push') {
      nextSteps = pushSteps(current, action.value, capacity)
    } else if (action.type === 'pop') {
      nextSteps = popSteps(current, capacity)
    } else if (action.type === 'peek') {
      nextSteps = peekSteps(current, capacity)
    } else if (action.type === 'isEmpty') {
      const target = action.stack ?? current
      nextSteps = isEmptySteps(target, capacity)
    } else if (action.type === 'isFull') {
      const target = action.stack ?? current
      nextSteps = isFullSteps(target, capacity)
    }

    if (nextSteps.length > 0) {
      allSteps.push(...nextSteps)
      current = [...nextSteps.at(-1).array]
    }
  }

  return allSteps
}
