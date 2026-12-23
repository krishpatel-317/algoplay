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
      note: `Start accessAt(v, index = ${index}) on vector of size ${n}.`,
      line: 'signature',
    }),
  )

  if (!Number.isInteger(index) || index < 0 || index >= n) {
    const validRange = n > 0 ? `0 to ${n - 1}` : 'none (vector is empty)'
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: `v.at(${index}) checks bounds: index ${index} is out of range for size ${n} (valid: ${validRange}) and throws std::out_of_range.`,
        line: 'return',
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
      note: `v.at(${index}) checks bounds (0 <= ${index} < ${n}) before reading.`,
      line: 'return',
    }),
  )

  steps.push(
    createStep({
      array: arr,
      size: n,
      highlights: { [index]: 'done' },
      labels: { [index]: `value = ${arr[index]}` },
      note: `Direct O(1) lookup: v.at(${index}) returns ${arr[index]}.`,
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
      note: `Start insertAt(v, index = ${index}, value = ${value}) on vector of size ${n}.`,
      line: 'signature',
    }),
  )

  if (n >= capacity) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: `AlgoPlay size limit reached (${n} >= ${capacity}). Cannot insert; returning false.`,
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
      note: `Limit (${n} < ${capacity}) and index (0 <= ${index} <= ${n}) are valid.`,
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
        note: `Happening inside v.insert(): inserting at the end (index ${n}), so no elements need to shift.`,
        line: 'call-insert',
      }),
    )
  } else {
    for (let i = n; i > index; i -= 1) {
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'active', [i - 1]: 'compare' },
          labels: { [i]: `slot ${i}`, [i - 1]: 'from' },
          note: `Happening inside v.insert(): prepare to shift v[${i - 1}] (${working[i - 1]}) right into v[${i}].`,
          line: 'call-insert',
        }),
      )

      working[i] = working[i - 1]
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'shift', [i - 1]: 'shift' },
          labels: { [i]: `← ${working[i]}`, [i - 1]: 'copied' },
          note: `Happening inside v.insert(): shift element right to v[${i}] = ${working[i]}.`,
          line: 'call-insert',
        }),
      )
    }
    steps.push(
      createStep({
        array: working,
        size: n,
        highlights: { [index]: 'active' },
        labels: { [index]: `slot ${index}` },
        note: `Happening inside v.insert(): shifting finished, opening slot ${index}.`,
        line: 'call-insert',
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
      note: `Happening inside v.insert(): place ${value} at v[${index}].`,
      line: 'call-insert',
    }),
  )

  n += 1
  steps.push(
    createStep({
      array: working,
      size: n,
      highlights: { [index]: 'done' },
      labels: { [index]: 'inserted' },
      note: `Happening inside v.insert(): vector size is now ${n}.`,
      line: 'call-insert',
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
      note: `Start deleteAt(v, index = ${index}) on vector of size ${n}.`,
      line: 'signature',
    }),
  )

  if (n === 0) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: 'Vector is already empty (size = 0). Cannot erase; returning false.',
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
      note: `Bounds valid (0 <= ${index} < ${n}). Target to erase is v[${index}] = ${removedValue}.`,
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
        note: `Happening inside v.erase(): erasing the last element (index ${index}), so no elements need to shift left.`,
        line: 'call-erase',
      }),
    )
  } else {
    for (let i = index; i < n - 1; i += 1) {
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'active', [i + 1]: 'compare' },
          labels: { [i]: `slot ${i}`, [i + 1]: 'next' },
          note: `Happening inside v.erase(): prepare to overwrite v[${i}] with v[${i + 1}] (${working[i + 1]}).`,
          line: 'call-erase',
        }),
      )

      working[i] = working[i + 1]
      steps.push(
        createStep({
          array: working,
          size: n,
          highlights: { [i]: 'shift', [i + 1]: 'shift' },
          labels: { [i]: `← ${working[i]}`, [i + 1]: 'shifted' },
          note: `Happening inside v.erase(): shift left v[${i}] = v[${i + 1}] (${working[i]}).`,
          line: 'call-erase',
        }),
      )
    }
    steps.push(
      createStep({
        array: working,
        size: n,
        note: `Happening inside v.erase(): left shifting finished.`,
        line: 'call-erase',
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
          ? 'Happening inside v.erase(): vector size shrinks to 0. All elements removed.'
          : `Happening inside v.erase(): vector size shrinks to ${n} and trailing slot is removed.`,
      line: 'call-erase',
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
      note: `Start traverse(v) on vector of size ${n}.`,
      line: 'signature',
    }),
  )

  if (n === 0) {
    steps.push(
      createStep({
        array: arr,
        size: n,
        note: 'Vector is empty, so range-for loop runs zero times.',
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
        labels: { ...doneLabels, [i]: `x = ${arr[i]}` },
        note: `Range-for advances to element v[${i}] (${arr[i]}).`,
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
        note: `Print x = ${arr[i]}. Output so far: ${printed}`,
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
      note: 'Reached end of vector; range-for loop ends.',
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
