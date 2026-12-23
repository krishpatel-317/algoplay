export const ARRAY_CAPACITY = 10

function createStep({ array, size, highlights = {}, labels = {}, note, line }) {
  return {
    array: [...array],
    size,
    highlights: { ...highlights },
    labels: { ...labels },
    note,
    line,
  }
}

export function accessSteps(inputArray, index) {
  const arr = [...inputArray]
  const n = arr.length
  const steps = []

  steps.push(
    createStep({
      array: arr,
      size: n,
      note: `Start accessAt(arr, n = ${n}, index = ${index}).`,
      line: 'signature',
    }),
  )

  if (!Number.isInteger(index) || index < 0 || index >= n) {
    const validRange = n > 0 ? `0 to ${n - 1}` : 'none (array is empty)'
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: `Index ${index} is out of bounds for size ${n} (valid range: ${validRange}). Throwing std::out_of_range.`,
        line: 'bounds',
      }),
    )
    return steps
  }

  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: { [index]: 'compare' },
      labels: { [index]: 'check' },
      note: `Bounds check passes: 0 <= ${index} < ${n}.`,
      line: 'bounds',
    }),
  )

  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: { [index]: 'done' },
      labels: { [index]: `value = ${arr[index]}` },
      note: `Direct O(1) lookup: return arr[${index}] (${arr[index]}).`,
      line: 'return',
    }),
  )

  return steps
}

export function insertSteps(inputArray, index, value, capacity = ARRAY_CAPACITY) {
  const arr = [...inputArray]
  let n = arr.length
  const steps = []

  steps.push(
    createStep({
      array: arr,
      size: n,
      note: `Start insertAt(arr, n = ${n}, capacity = ${capacity}, index = ${index}, value = ${value}).`,
      line: 'signature',
    }),
  )

  if (n >= capacity) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: `Array is at full capacity (${n} >= ${capacity}). Cannot insert; returning false.`,
        line: 'bounds',
      }),
    )
    return steps
  }

  if (!Number.isInteger(index) || index < 0 || index > n) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: `Index ${index} is out of bounds for insertion (valid range: 0 to ${n}). Returning false.`,
        line: 'bounds',
      }),
    )
    return steps
  }

  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: index < n ? { [index]: 'compare' } : {},
      labels: index < n ? { [index]: 'target' } : {},
      note: `Capacity (${n} < ${capacity}) and index (0 <= ${index} <= ${n}) are valid.`,
      line: 'bounds',
    }),
  )

  const working = [...arr, null]

  if (index === n) {
    steps.push(
      createStep({
        array: working,
        size: n,
        highlights: { [n]: 'active' },
        labels: { [n]: `slot ${n}` },
        note: `Loop condition i > ${index} is false (${n} > ${index}); no elements need to shift.`,
        line: 'loop',
      }),
    )
  } else {
    for (let i = n; i > index; i -= 1) {
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'active', [i - 1]: 'compare' },
          labels: { [i]: `i = ${i}`, [i - 1]: 'from' },
          note: `Loop i = ${i} (> ${index}): prepare to shift arr[${i - 1}] (${working[i - 1]}) right into arr[${i}].`,
          line: 'loop',
        }),
      )

      working[i] = working[i - 1]
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'shift', [i - 1]: 'shift' },
          labels: { [i]: `← ${working[i]}`, [i - 1]: 'copied' },
          note: `Shift right: arr[${i}] = arr[${i - 1}] (${working[i]}).`,
          line: 'shift',
        }),
      )
    }
    steps.push(
      createStep({
        array: working,
        size: n,
        highlights: { [index]: 'active' },
        labels: { [index]: `slot ${index}` },
        note: `Loop condition i > ${index} is false (i = ${index}), so the shift loop ends.`,
        line: 'loop',
      }),
    )
  }

  working[index] = value
  steps.push(
    createStep({
      array: working,
      size: n,
      highlights: { [index]: 'active' },
      labels: { [index]: `write ${value}` },
      note: `Write new value: arr[${index}] = ${value}.`,
      line: 'assign',
    }),
  )

  n += 1
  steps.push(
    createStep({
      array: working,
      size: n,
      highlights: { [index]: 'done' },
      labels: { [index]: 'inserted' },
      note: `Increment logical size n to ${n}.`,
      line: 'increment',
    }),
  )

  steps.push(
    createStep({
      array: working,
      size: n,
      highlights: { [index]: 'done' },
      labels: { [index]: 'inserted' },
      note: `Inserted ${value} at index ${index}. Returning true.`,
      line: 'return',
    }),
  )

  return steps
}

export function deleteSteps(inputArray, index) {
  const arr = [...inputArray]
  let n = arr.length
  const steps = []

  steps.push(
    createStep({
      array: arr,
      size: n,
      note: `Start deleteAt(arr, n = ${n}, index = ${index}).`,
      line: 'signature',
    }),
  )

  if (n === 0) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: 'Array is already empty (n = 0). Cannot delete; returning false.',
        line: 'bounds',
      }),
    )
    return steps
  }

  if (!Number.isInteger(index) || index < 0 || index >= n) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: `Index ${index} is out of bounds for size ${n} (valid range: 0 to ${n - 1}). Returning false.`,
        line: 'bounds',
      }),
    )
    return steps
  }

  const removedValue = arr[index]
  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: { [index]: 'shift' },
      labels: { [index]: 'remove' },
      note: `Bounds valid (0 <= ${index} < ${n}). Target to remove is arr[${index}] = ${removedValue}.`,
      line: 'bounds',
    }),
  )

  const working = [...arr]

  if (index === n - 1) {
    steps.push(
      createStep({
        array: working,
        size: n,
        highlights: { [index]: 'shift' },
        labels: { [index]: 'last' },
        note: `Loop condition i < n - 1 (${index} < ${n - 1}) is false; no elements need to shift left.`,
        line: 'loop',
      }),
    )
  } else {
    for (let i = index; i < n - 1; i += 1) {
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'active', [i + 1]: 'compare' },
          labels: { [i]: `i = ${i}`, [i + 1]: 'next' },
          note: `Loop i = ${i} (< ${n - 1}): prepare to overwrite arr[${i}] with arr[${i + 1}] (${working[i + 1]}).`,
          line: 'loop',
        }),
      )

      working[i] = working[i + 1]
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'shift', [i + 1]: 'shift' },
          labels: { [i]: `← ${working[i]}`, [i + 1]: 'shifted' },
          note: `Shift left: arr[${i}] = arr[${i + 1}] (${working[i]}).`,
          line: 'shift',
        }),
      )
    }
    steps.push(
      createStep({
        array: working,
        size: n,
        note: `Loop condition i < n - 1 is false (${n - 1} < ${n - 1}), so the shift loop ends.`,
        line: 'loop',
      }),
    )
  }

  n -= 1
  const finalArray = working.slice(0, n)

  steps.push(
    createStep({
      array: finalArray,
      size: n,
      highlights: n > 0 && index < n ? { [index]: 'done' } : {},
      labels: n > 0 && index < n ? { [index]: 'shifted' } : {},
      note:
        n === 0
          ? 'Decrement logical size n to 0. All elements removed.'
          : `Decrement logical size n to ${n}. Trailing duplicate slot is removed from view.`,
      line: 'decrement',
    }),
  )

  steps.push(
    createStep({
      array: finalArray,
      size: n,
      highlights: {},
      labels: {},
      note:
        n === 0
          ? `Deleted ${removedValue}. Array is now empty (size = 0). Returning true.`
          : `Deleted ${removedValue} at index ${index}. Size is now ${n}. Returning true.`,
      line: 'return',
    }),
  )

  return steps
}

export function traverseSteps(inputArray) {
  const arr = [...inputArray]
  const n = arr.length
  const steps = []

  steps.push(
    createStep({
      array: arr,
      size: n,
      note: `Start traverse(arr, n = ${n}).`,
      line: 'signature',
    }),
  )

  if (n === 0) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: 'Loop condition i < 0 is false; array is empty.',
        line: 'loop',
      }),
    )
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: 'Traversal complete (0 elements visited).',
        line: 'close',
      }),
    )
    return steps
  }

  for (let i = 0; i < n; i += 1) {
    const doneHighlights = {}
    const doneLabels = {}
    for (let k = 0; k < i; k += 1) {
      doneHighlights[k] = 'done'
      doneLabels[k] = 'visited'
    }

    steps.push(
      createStep({
        array: arr,
        size: n,
        highlights: { ...doneHighlights, [i]: 'compare' },
        labels: { ...doneLabels, [i]: `i = ${i}` },
        note: `Check loop condition: i = ${i} < ${n} is true.`,
        line: 'loop',
      }),
    )

    const printed = arr.slice(0, i + 1).join(' ')
    steps.push(
      createStep({
        array: arr,
        size: n,
        highlights: { ...doneHighlights, [i]: 'active' },
        labels: { ...doneLabels, [i]: 'visit' },
        note: `Visit arr[${i}] = ${arr[i]}. Output so far: ${printed}`,
        line: 'print',
      }),
    )
  }

  const allDone = {}
  const allLabels = {}
  for (let k = 0; k < n; k += 1) {
    allDone[k] = 'done'
    allLabels[k] = 'visited'
  }

  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: allDone,
      labels: allLabels,
      note: `Loop condition i < n is false (i = ${n} == ${n}), so the loop ends.`,
      line: 'loop',
    }),
  )

  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: allDone,
      labels: allLabels,
      note: `Traversal complete. Visited all ${n} elements: ${arr.join(' ')}.`,
      line: 'close',
    }),
  )

  return steps
}
