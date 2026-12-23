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
      note: `Start linearSearch(v, target = ${target}) on vector of size ${n}.`,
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
        labels: { ...checkedLabels, [i]: `it -> [${i}]` },
        note: `Happening inside std::find(): advance iterator to index ${i}.`,
        line: 'call-find',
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
          note: `Happening inside std::find(): *it (${arr[i]}) == ${target}; iterator stops at index ${i}.`,
          line: 'call-find',
          comparisons,
          foundIndex: i,
        }),
      )
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: { ...checkedHighlights, [i]: 'done' },
          labels: { ...checkedLabels, [i]: 'found' },
          note: `it != v.end(), so int(it - v.begin()) returns index ${i}.`,
          line: 'return',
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
        note: `Happening inside std::find(): *it (${arr[i]}) != ${target}; continue scanning.`,
        line: 'call-find',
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
      note: `Happening inside std::find(): reached v.end() without finding ${target}.`,
      line: 'call-find',
      comparisons,
    }),
  )

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      highlights: allChecked,
      labels: allLabels,
      note: `it == v.end(), so ternary returns -1 (${target} not found).`,
      line: 'return',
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
      note: `Start binarySearch(v, target = ${target}) on sorted vector of size ${n}.`,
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
      note: `Happening inside std::lower_bound(): search window starts at low = ${low}, high = ${high}.`,
      line: 'call-lower-bound',
      comparisons,
    }),
  )

  while (low <= high) {
    const outState = buildOutHighlights(n, low, high)
    const mid = low + Math.floor((high - low) / 2)
    const midLabels = buildBinaryPointers(low, high, mid)

    steps.push(
      createSearchStep({
        array: arr,
        ids,
        highlights: { ...outState.highlights, [mid]: 'active' },
        labels: { ...outState.labels, ...midLabels },
        note: `Happening inside std::lower_bound(): check midpoint mid = ${mid} (v[${mid}] = ${arr[mid]}).`,
        line: 'call-lower-bound',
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
          labels: { ...outState.labels, [mid]: '*it' },
          note: `Happening inside std::lower_bound(): iterator it stops at index ${mid} (v[${mid}] = ${arr[mid]} >= ${target}).`,
          line: 'call-lower-bound',
          comparisons,
        }),
      )
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: { ...outState.highlights, [mid]: 'done' },
          labels: { ...outState.labels, [mid]: 'check' },
          note: `Verify match: it != v.end() and *it (${arr[mid]}) == ${target}, so condition is false.`,
          line: 'check',
          comparisons,
        }),
      )
      steps.push(
        createSearchStep({
          array: arr,
          ids,
          highlights: { ...outState.highlights, [mid]: 'done' },
          labels: { ...outState.labels, [mid]: 'found' },
          note: `Return index int(it - v.begin()) = ${mid}.`,
          line: 'return',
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
        note: `Happening inside std::lower_bound(): compare v[${mid}] (${arr[mid]}) with ${target}.`,
        line: 'call-lower-bound',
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
          note: `Happening inside std::lower_bound(): v[${mid}] (${arr[mid]}) < ${target}, discard left half (low = ${nextLow}).`,
          line: 'call-lower-bound',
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
          note: `Happening inside std::lower_bound(): v[${mid}] (${arr[mid]}) > ${target}, discard right half (high = ${nextHigh}).`,
          line: 'call-lower-bound',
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
      note:
        low >= n
          ? `Happening inside std::lower_bound(): all elements < ${target}, so it returns v.end().`
          : `Happening inside std::lower_bound(): it stops at first element >= ${target} (v[${low}] = ${arr[low]}).`,
      line: 'call-lower-bound',
      comparisons,
    }),
  )

  steps.push(
    createSearchStep({
      array: arr,
      ids,
      highlights: allOut.highlights,
      labels: allOut.labels,
      note:
        low >= n
          ? `it == v.end() is true, so target ${target} is absent; returning -1.`
          : `*it (${arr[low]}) != ${target} is true, so target ${target} is absent; returning -1.`,
      line: 'check',
      comparisons,
      foundIndex: -1,
    }),
  )

  return steps
}
