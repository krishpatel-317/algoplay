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

export function pushSteps(inputStack, value, capacityOrOptions = STACK_CAPACITY) {
  const { capacity = STACK_CAPACITY, mode = 'manual' } =
    typeof capacityOrOptions === 'number'
      ? { capacity: capacityOrOptions, mode: 'manual' }
      : capacityOrOptions ?? {}
  const isStd = mode === 'std'
  const s = [...inputStack]
  const steps = []
  const topIdx = s.length - 1

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: isStd
        ? `Call push(s, ${value}). Current size is ${s.length}/${capacity}.`
        : `Call push(${value}). Current top = ${topIdx} (size ${s.length}/${capacity}).`,
      line: 'push-sig',
    }),
  )

  const full = s.length >= capacity

  if (isStd) {
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: topIdx >= 0 ? { [topIdx]: full ? 'shift' : 'compare' } : {},
        labels: topIdx >= 0 ? { [topIdx]: full ? 'TOP · full' : 'TOP' } : {},
        statusTag: full
          ? { tone: 'rose', text: 'Stack overflow' }
          : { tone: 'amber', text: 'size < 5' },
        note: full
          ? `Stack overflow: AlgoPlay limit reached (s.size() == ${capacity}). Returning false.`
          : `AlgoPlay size check: s.size() == CAPACITY (${s.length} == ${capacity}) is false.`,
        line: 'push-check',
      }),
    )

    if (full) {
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
        note: `s.push(${value}) places ${value} onto the top of the stack (size ${s.length}/${capacity}).`,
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
        note: `Push complete: ${value} is now at s.top(). Returning true.`,
        line: 'push-return',
      }),
    )

    return steps
  }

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

export function popSteps(inputStack, capacityOrOptions = STACK_CAPACITY) {
  const { capacity = STACK_CAPACITY, mode = 'manual' } =
    typeof capacityOrOptions === 'number'
      ? { capacity: capacityOrOptions, mode: 'manual' }
      : capacityOrOptions ?? {}
  const isStd = mode === 'std'
  const s = [...inputStack]
  const steps = []
  const topIdx = s.length - 1

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: isStd
        ? `Call pop(s, removed). Current size is ${s.length}/${capacity}.`
        : `Call pop(removed). Current top = ${topIdx}.`,
      line: 'pop-sig',
    }),
  )

  const empty = s.length === 0

  if (isStd) {
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
        labels: topIdx >= 0 ? { [topIdx]: 'TOP · check' } : {},
        statusTag: empty
          ? { tone: 'rose', text: 'Stack underflow' }
          : { tone: 'amber', text: 's.empty() -> false' },
        note: empty
          ? 'Stack underflow: s.empty() is true. Returning false.'
          : 'Check if (s.empty()): false, so stack has a top element.',
        line: 'pop-check',
      }),
    )

    if (empty) {
      return steps
    }

    const removed = s[topIdx]
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: { [topIdx]: 'compare' },
        labels: { [topIdx]: 's.top()' },
        statusTag: { tone: 'cobalt', text: `Read ${removed}` },
        note: `Read removed = s.top() (${removed}). Note: s.top() reads without removing.`,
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
        highlights: newTop >= 0 ? { [newTop]: 'shift' } : {},
        labels: newTop >= 0 ? { [newTop]: 'TOP' } : {},
        statusTag: { tone: 'rose', text: `Popped ${removed}` },
        note: `Call s.pop() to discard ${removed} from the top (size ${s.length}/${capacity}).`,
        line: 'pop-pop',
        resultValue: removed,
      }),
    )

    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: newTop >= 0 ? { [newTop]: 'done' } : {},
        labels: newTop >= 0 ? { [newTop]: 'TOP' } : {},
        statusTag: { tone: 'emerald', text: `Popped ${removed}` },
        note:
          newTop >= 0
            ? `Pop complete: ${removed} removed; TOP is now ${s[newTop]}. Returning true.`
            : `Pop complete: ${removed} removed; stack is now empty. Returning true.`,
        line: 'pop-return',
        resultValue: removed,
      }),
    )

    return steps
  }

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

export function peekSteps(inputStack, capacityOrOptions = STACK_CAPACITY) {
  const { capacity = STACK_CAPACITY, mode = 'manual' } =
    typeof capacityOrOptions === 'number'
      ? { capacity: capacityOrOptions, mode: 'manual' }
      : capacityOrOptions ?? {}
  const isStd = mode === 'std'
  const s = [...inputStack]
  const steps = []
  const topIdx = s.length - 1

  steps.push(
    createStackStep({
      stack: s,
      capacity,
      highlights: topIdx >= 0 ? { [topIdx]: 'active' } : {},
      labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
      note: isStd
        ? `Call peek(s, value). Current size is ${s.length}/${capacity}.`
        : `Call peek(value). Current top = ${topIdx}.`,
      line: 'peek-sig',
    }),
  )

  const empty = s.length === 0

  if (isStd) {
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
        labels: topIdx >= 0 ? { [topIdx]: 'TOP · check' } : {},
        statusTag: empty
          ? { tone: 'rose', text: 'Stack is empty' }
          : { tone: 'amber', text: 's.empty() -> false' },
        note: empty
          ? 'Stack is empty: s.empty() is true, so calling s.top() would be undefined behavior. Returning false.'
          : 'Check if (s.empty()): false, so s.top() can be safely read.',
        line: 'peek-check',
      }),
    )

    if (empty) {
      return steps
    }

    const value = s[topIdx]
    steps.push(
      createStackStep({
        stack: s,
        capacity,
        highlights: { [topIdx]: 'active' },
        labels: { [topIdx]: 's.top()' },
        statusTag: { tone: 'cobalt', text: `TOP = ${value}` },
        note: `Read value = s.top() (${value}). Stack remains unchanged.`,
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

export function isEmptySteps(inputStack, capacityOrOptions = STACK_CAPACITY) {
  const { capacity = STACK_CAPACITY, mode = 'manual' } =
    typeof capacityOrOptions === 'number'
      ? { capacity: capacityOrOptions, mode: 'manual' }
      : capacityOrOptions ?? {}
  const isStd = mode === 'std'
  const s = [...inputStack]
  const topIdx = s.length - 1
  const empty = topIdx === -1

  if (isStd) {
    return [
      createStackStep({
        stack: s,
        capacity,
        highlights: topIdx >= 0 ? { [topIdx]: 'compare' } : {},
        labels: topIdx >= 0 ? { [topIdx]: 'TOP' } : {},
        statusTag: empty
          ? { tone: 'emerald', text: 's.empty() -> true' }
          : { tone: 'amber', text: 's.empty() -> false' },
        note: empty
          ? 's.empty() returns true because size == 0.'
          : `s.empty() returns false because stack holds ${s.length} item(s).`,
        line: 'isEmpty-fn',
        resultValue: empty,
      }),
    ]
  }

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

export function isFullSteps(inputStack, capacityOrOptions = STACK_CAPACITY) {
  const { capacity = STACK_CAPACITY, mode = 'manual' } =
    typeof capacityOrOptions === 'number'
      ? { capacity: capacityOrOptions, mode: 'manual' }
      : capacityOrOptions ?? {}
  const isStd = mode === 'std'
  const s = [...inputStack]
  const topIdx = s.length - 1
  const full = s.length === capacity

  if (isStd) {
    return [
      createStackStep({
        stack: s,
        capacity,
        highlights: topIdx >= 0 ? { [topIdx]: full ? 'done' : 'compare' } : {},
        labels: topIdx >= 0 ? { [topIdx]: full ? 'TOP · full' : 'TOP' } : {},
        statusTag: full
          ? { tone: 'emerald', text: 'isFull -> true' }
          : { tone: 'amber', text: 'isFull -> false' },
        note: full
          ? `s.size() == CAPACITY (${s.length} == ${capacity}) is true (AlgoPlay visual limit).`
          : `s.size() == CAPACITY (${s.length} == ${capacity}) is false (${capacity - s.length} slot(s) free).`,
        line: 'isFull-fn',
        resultValue: full,
      }),
    ]
  }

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
  capacityOrOptions = STACK_CAPACITY,
) {
  const opts =
    typeof capacityOrOptions === 'number'
      ? { capacity: capacityOrOptions, mode: 'manual' }
      : {
          capacity: capacityOrOptions?.capacity ?? STACK_CAPACITY,
          mode: capacityOrOptions?.mode ?? 'manual',
        }
  let current = [...initialStack]
  const allSteps = []

  for (const action of actions) {
    let nextSteps = []
    if (action.type === 'push') {
      nextSteps = pushSteps(current, action.value, opts)
    } else if (action.type === 'pop') {
      nextSteps = popSteps(current, opts)
    } else if (action.type === 'peek') {
      nextSteps = peekSteps(current, opts)
    } else if (action.type === 'isEmpty') {
      const target = action.stack ?? current
      nextSteps = isEmptySteps(target, opts)
    } else if (action.type === 'isFull') {
      const target = action.stack ?? current
      nextSteps = isFullSteps(target, opts)
    }

    if (nextSteps.length > 0) {
      allSteps.push(...nextSteps)
      current = [...nextSteps.at(-1).array]
    }
  }

  return allSteps
}
