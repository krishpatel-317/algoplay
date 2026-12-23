function createSearchStep({
  array,
  ids,
  highlights = {},
  labels = {},
  note,
  line,
  comparisons = 0,
  foundIndex = null,
}) {
  return {
    array: [...array],
    ids: [...ids],
    size: array.length,
    highlights: { ...highlights },
    labels: { ...labels },
    note,
    line,
    metrics: { comparisons },
    foundIndex,
  }
}

export function linearSearchSteps(inputArray, target) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, idx) => idx)
  const steps = []
  let comparisons = 0

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      note: `Start linearSearch(arr, n = ${n}, target = ${target}).`,
      line: 'signature',
      comparisons,
    }),
  )

  for (let i = 0; i < n; i += 1) {
    const checkedHighlights = {}
    const checkedLabels = {}
    for (let k = 0; k < i; k += 1) {
      checkedHighlights[k] = 'out'
      checkedLabels[k] = 'checked'
    }

    steps.push(
      createSearchStep({
        array: arr,
        ids,
        highlights: { ...checkedHighlights, [i]: 'active' },
        labels: { ...checkedLabels, [i]: `i = ${i}` },
        note: `Loop i = ${i} (< ${n}): advance to index ${i}.`,
        line: 'loop',
        comparisons,
      }),
    )

    comparisons += 1
    if (arr[i] === target) {
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: { ...checkedHighlights, [i]: 'done' },
          labels: { ...checkedLabels, [i]: 'found' },
          note: `Match! arr[${i}] (${arr[i]}) == ${target}. Returning index ${i}.`,
          line: 'compare',
          comparisons,
          foundIndex: i,
        }),
      )
      return steps
    }

    steps.push(
      createSearchStep({
        array: arr,
        ids,
        highlights: { ...checkedHighlights, [i]: 'compare' },
        labels: { ...checkedLabels, [i]: `${arr[i]} != ${target}` },
        note: `Compare arr[${i}] (${arr[i]}) == ${target} -> false. Keep scanning.`,
        line: 'compare',
        comparisons,
      }),
    )
  }

  const allChecked = {}
  const allLabels = {}
  for (let k = 0; k < n; k += 1) {
    allChecked[k] = 'out'
    allLabels[k] = 'checked'
  }

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      highlights: allChecked,
      labels: allLabels,
      note: `Loop condition i < n is false (i = ${n} == ${n}), so the loop ends.`,
      line: 'loop',
      comparisons,
    }),
  )

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      highlights: allChecked,
      labels: allLabels,
      note: `Target ${target} was not found in the array. Returning -1.`,
      line: 'not-found',
      comparisons,
      foundIndex: -1,
    }),
  )

  return steps
}

function buildBinaryPointers(low, high, mid = null) {
  const map = new Map()
  const add = (idx, name) => {
    if (idx < 0) return
    const list = map.get(idx) ?? []
    list.push(name)
    map.set(idx, list)
  }
  add(low, 'low')
  if (mid !== null) add(mid, 'mid')
  add(high, 'high')
  const labels = {}
  for (const [idx, names] of map.entries()) {
    labels[idx] = names.join(' · ')
  }
  return labels
}

function buildOutHighlights(n, low, high) {
  const highlights = {}
  const labels = {}
  for (let idx = 0; idx < n; idx += 1) {
    if (idx < low || idx > high) {
      highlights[idx] = 'out'
      labels[idx] = 'out'
    }
  }
  return { highlights, labels }
}

export function binarySearchSteps(inputArray, target) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, idx) => idx)
  const steps = []
  let comparisons = 0

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      note: `Start binarySearch(arr, n = ${n}, target = ${target}).`,
      line: 'signature',
      comparisons,
    }),
  )

  let low = 0
  let high = n - 1

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      labels: n > 0 ? buildBinaryPointers(low, high) : {},
      note: `Initialize search window: low = ${low}, high = ${high}.`,
      line: 'init',
      comparisons,
    }),
  )

  while (low <= high) {
    const outState = buildOutHighlights(n, low, high)
    const ptrLabels = buildBinaryPointers(low, high)

    steps.push(
      createSearchStep({
        array: arr,
        ids,
        highlights: outState.highlights,
        labels: { ...outState.labels, ...ptrLabels },
        note: `Check while (low <= high): ${low} <= ${high} is true.`,
        line: 'loop',
        comparisons,
      }),
    )

    const mid = low + Math.floor((high - low) / 2)
    const midLabels = buildBinaryPointers(low, high, mid)

    steps.push(
      createSearchStep({
        array: arr,
        ids,
        highlights: { ...outState.highlights, [mid]: 'active' },
        labels: { ...outState.labels, ...midLabels },
        note: `Compute midpoint mid = ${low} + (${high} - ${low}) / 2 = ${mid} (arr[${mid}] = ${arr[mid]}).`,
        line: 'mid',
        comparisons,
      }),
    )

    comparisons += 1
    if (arr[mid] === target) {
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: { ...outState.highlights, [mid]: 'done' },
          labels: { ...outState.labels, [mid]: 'found' },
          note: `Match! arr[${mid}] (${arr[mid]}) == ${target}. Returning index ${mid}.`,
          line: 'found',
          comparisons,
          foundIndex: mid,
        }),
      )
      return steps
    }

    steps.push(
      createSearchStep({
        array: arr,
        ids,
        highlights: { ...outState.highlights, [mid]: 'compare' },
        labels: { ...outState.labels, ...midLabels },
        note: `Compare arr[${mid}] (${arr[mid]}) == ${target} -> false.`,
        line: 'found',
        comparisons,
      }),
    )

    if (arr[mid] < target) {
      const nextLow = mid + 1
      const nextOut = buildOutHighlights(n, nextLow, high)
      const nextPtrs = buildBinaryPointers(nextLow <= high ? nextLow : -1, nextLow <= high ? high : -1)
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: nextOut.highlights,
          labels: { ...nextOut.labels, ...nextPtrs },
          note: `arr[${mid}] (${arr[mid]}) < ${target}: discard left half and set low = ${nextLow}.`,
          line: 'go-right',
          comparisons,
        }),
      )
      low = nextLow
    } else {
      const nextHigh = mid - 1
      const nextOut = buildOutHighlights(n, low, nextHigh)
      const nextPtrs = buildBinaryPointers(low <= nextHigh ? low : -1, low <= nextHigh ? nextHigh : -1)
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: nextOut.highlights,
          labels: { ...nextOut.labels, ...nextPtrs },
          note: `arr[${mid}] (${arr[mid]}) > ${target}: discard right half and set high = ${nextHigh}.`,
          line: 'go-left',
          comparisons,
        }),
      )
      high = nextHigh
    }
  }

  const allOut = buildOutHighlights(n, 0, -1)
  steps.push(
    createSearchStep({
      array: arr,
      ids,
      highlights: allOut.highlights,
      labels: allOut.labels,
      note: `Loop condition while (low <= high) is false (${low} <= ${high} is false), so the loop ends.`,
      line: 'loop',
      comparisons,
    }),
  )

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      highlights: allOut.highlights,
      labels: allOut.labels,
      note: `Window is empty (low = ${low} > high = ${high}). Target ${target} not found; returning -1.`,
      line: 'not-found',
      comparisons,
      foundIndex: -1,
    }),
  )

  return steps
}
