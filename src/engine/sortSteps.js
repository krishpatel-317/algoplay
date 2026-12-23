function createSortStep({
  array,
  ids,
  highlights = {},
  labels = {},
  note,
  line,
  callLabel = null,
  comparisons = 0,
  swaps = 0,
  mutationKind = 'swaps',
  liftedKey = null,
  tempRow = null,
  range = null,
}) {
  return {
    array: [...array],
    ids: [...ids],
    size: array.length,
    highlights: { ...highlights },
    labels: { ...labels },
    note,
    line,
    callLabel,
    metrics: {
      comparisons,
      mutations: swaps,
      mutationLabel: mutationKind,
    },
    liftedKey: liftedKey ? { ...liftedKey } : null,
    tempRow: tempRow
      ? {
          low: tempRow.low,
          values: [...tempRow.values],
          activeIndex: tempRow.activeIndex ?? null,
        }
      : null,
    range: range ? { ...range } : null,
  }
}

function buildSortedState(indices) {
  const highlights = {}
  const labels = {}
  for (const idx of indices) {
    highlights[idx] = 'done'
    labels[idx] = 'sorted'
  }
  return { highlights, labels }
}

function allSortedIndices(n) {
  return Array.from({ length: n }, (_, i) => i)
}

export function bubbleSortSteps(inputArray) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, i) => i)
  const steps = []
  let comparisons = 0
  let swaps = 0

  steps.push(
    createSortStep({
      array: arr,
      ids,
      note: `Start bubbleSort(arr, n = ${n}).`,
      line: 'signature',
      comparisons,
      swaps,
    }),
  )

  const settled = new Set()

  for (let pass = 0; pass < n - 1; pass += 1) {
    const sorted = buildSortedState(settled)
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: sorted.highlights,
        labels: sorted.labels,
        note: `Pass ${pass + 1} (pass = ${pass} < ${n - 1}): bubble largest unsorted item to index ${n - 1 - pass}.`,
        line: 'outer-loop',
        comparisons,
        swaps,
      }),
    )

    let swapped = false
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: sorted.highlights,
        labels: sorted.labels,
        note: `Pass ${pass + 1}: reset swapped = false.`,
        line: 'reset-swapped',
        comparisons,
        swaps,
      }),
    )

    for (let i = 0; i < n - 1 - pass; i += 1) {
      const base = buildSortedState(settled)
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { ...base.highlights, [i]: 'active', [i + 1]: 'active' },
          labels: { ...base.labels, [i]: `i=${i}`, [i + 1]: `i+1` },
          note: `Pass ${pass + 1}, i = ${i}: inspect pair arr[${i}] and arr[${i + 1}].`,
          line: 'inner-loop',
          comparisons,
          swaps,
        }),
      )

      comparisons += 1
      const willSwap = arr[i] > arr[i + 1]
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { ...base.highlights, [i]: 'compare', [i + 1]: 'compare' },
          labels: {
            ...base.labels,
            [i]: `${arr[i]}`,
            [i + 1]: `${arr[i + 1]}`,
          },
          note: `Compare arr[${i}] (${arr[i]}) > arr[${i + 1}] (${arr[i + 1]}) -> ${willSwap ? 'true, swap needed' : 'false, keep order'}.`,
          line: 'compare',
          comparisons,
          swaps,
        }),
      )

      if (willSwap) {
        ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
        ;[ids[i], ids[i + 1]] = [ids[i + 1], ids[i]]
        swaps += 1

        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: { ...base.highlights, [i]: 'shift', [i + 1]: 'shift' },
            labels: { ...base.labels, [i]: 'swap', [i + 1]: 'swap' },
            note: `Swap arr[${i}] and arr[${i + 1}] -> [${arr[i]}, ${arr[i + 1]}].`,
            line: 'swap',
            comparisons,
            swaps,
          }),
        )

        swapped = true
        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: { ...base.highlights, [i]: 'active', [i + 1]: 'active' },
            labels: { ...base.labels, [i]: 'swapped', [i + 1]: 'swapped' },
            note: 'Set swapped = true for this pass.',
            line: 'set-swapped',
            comparisons,
            swaps,
          }),
        )
      }
    }

    settled.add(n - 1 - pass)
    const afterPass = buildSortedState(settled)

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: afterPass.highlights,
        labels: afterPass.labels,
        note: `Inner loop condition i < ${n - 1 - pass} is false, so pass ${pass + 1} inner loop ends.`,
        line: 'inner-loop',
        comparisons,
        swaps,
      }),
    )

    if (!swapped) {
      const allDone = buildSortedState(allSortedIndices(n))
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: allDone.highlights,
          labels: allDone.labels,
          note: `No swaps in pass ${pass + 1} (!swapped is true): array is already sorted, breaking early.`,
          line: 'early-exit',
          comparisons,
          swaps,
        }),
      )
      return steps
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: afterPass.highlights,
        labels: afterPass.labels,
        note: `End of pass ${pass + 1}: swapped is true; arr[${n - 1 - pass}] (${arr[n - 1 - pass]}) is settled.`,
        line: 'early-exit',
        comparisons,
        swaps,
      }),
    )
  }

  const allDone = buildSortedState(allSortedIndices(n))
  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Outer loop condition pass < ${Math.max(0, n - 1)} is false, so outer loop ends.`,
      line: 'outer-loop',
      comparisons,
      swaps,
    }),
  )

  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Bubble sort complete. Array sorted in ${comparisons} comparisons and ${swaps} swaps.`,
      line: 'close',
      comparisons,
      swaps,
    }),
  )

  return steps
}

export function selectionSortSteps(inputArray) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, i) => i)
  const steps = []
  let comparisons = 0
  let swaps = 0

  steps.push(
    createSortStep({
      array: arr,
      ids,
      note: `Start selectionSort(arr, n = ${n}).`,
      line: 'signature',
      comparisons,
      swaps,
    }),
  )

  const settled = new Set()

  for (let i = 0; i < n - 1; i += 1) {
    const base = buildSortedState(settled)
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...base.highlights, [i]: 'active' },
        labels: { ...base.labels, [i]: `i=${i}` },
        note: `Outer pass i = ${i}: find smallest value in [${i}..${n - 1}].`,
        line: 'outer-loop',
        comparisons,
        swaps,
      }),
    )

    let minIndex = i
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...base.highlights, [minIndex]: 'active' },
        labels: { ...base.labels, [minIndex]: 'min' },
        note: `Initialize minIndex = ${i} (value ${arr[i]}).`,
        line: 'init-min',
        comparisons,
        swaps,
      }),
    )

    for (let j = i + 1; j < n; j += 1) {
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: {
            ...base.highlights,
            [minIndex]: 'active',
            [j]: 'compare',
          },
          labels: {
            ...base.labels,
            [minIndex]: 'min',
            [j]: `j=${j}`,
          },
          note: `Scan j = ${j} (current min at ${minIndex} is ${arr[minIndex]}).`,
          line: 'inner-loop',
          comparisons,
          swaps,
        }),
      )

      comparisons += 1
      const isSmaller = arr[j] < arr[minIndex]
      const prevMin = minIndex
      if (isSmaller) {
        minIndex = j
      }

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: {
            ...base.highlights,
            [prevMin]: isSmaller ? 'compare' : 'active',
            [j]: isSmaller ? 'active' : 'compare',
          },
          labels: {
            ...base.labels,
            [prevMin]: isSmaller ? 'old min' : 'min',
            [j]: isSmaller ? 'new min' : `j=${j}`,
          },
          note: isSmaller
            ? `Compare arr[${j}] (${arr[j]}) < arr[${prevMin}] (${arr[prevMin]}) -> true, update minIndex = ${j}.`
            : `Compare arr[${j}] (${arr[j]}) < arr[${prevMin}] (${arr[prevMin]}) -> false, keep minIndex = ${prevMin}.`,
          line: 'compare',
          comparisons,
          swaps,
        }),
      )
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...base.highlights, [minIndex]: 'active' },
        labels: { ...base.labels, [minIndex]: 'min' },
        note: `Inner loop condition j < ${n} is false (j = ${n}), so scan ends with minIndex = ${minIndex}.`,
        line: 'inner-loop',
        comparisons,
        swaps,
      }),
    )

    if (minIndex !== i) {
      ;[arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]
      ;[ids[i], ids[minIndex]] = [ids[minIndex], ids[i]]
      swaps += 1

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: {
            ...base.highlights,
            [i]: 'shift',
            [minIndex]: 'shift',
          },
          labels: {
            ...base.labels,
            [i]: 'swap',
            [minIndex]: 'swap',
          },
          note: `minIndex (${minIndex}) != i (${i}): swap arr[${i}] and arr[${minIndex}] -> ${arr[i]} placed at front.`,
          line: 'swap',
          comparisons,
          swaps,
        }),
      )
    } else {
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { ...base.highlights, [i]: 'done' },
          labels: { ...base.labels, [i]: 'min=i' },
          note: `minIndex == i (${i}): arr[${i}] (${arr[i]}) is already in its sorted spot.`,
          line: 'swap',
          comparisons,
          swaps,
        }),
      )
    }

    settled.add(i)
  }

  const allDone = buildSortedState(allSortedIndices(n))
  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Outer loop condition i < ${Math.max(0, n - 1)} is false, so selection sort loop ends.`,
      line: 'outer-loop',
      comparisons,
      swaps,
    }),
  )

  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Selection sort complete. Array sorted in ${comparisons} comparisons and ${swaps} swaps.`,
      line: 'close',
      comparisons,
      swaps,
    }),
  )

  return steps
}

export function insertionSortSteps(inputArray) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, i) => i)
  const steps = []
  let comparisons = 0
  let writes = 0

  steps.push(
    createSortStep({
      array: arr,
      ids,
      note: `Start insertionSort(arr, n = ${n}).`,
      line: 'signature',
      comparisons,
      swaps: writes,
      mutationKind: 'writes',
    }),
  )

  for (let i = 1; i < n; i += 1) {
    const prefix = {}
    const prefixLabels = {}
    for (let k = 0; k < i; k += 1) {
      prefix[k] = 'done'
      prefixLabels[k] = 'sorted'
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...prefix, [i]: 'active' },
        labels: { ...prefixLabels, [i]: `i=${i}` },
        note: `Outer loop i = ${i}: insert arr[${i}] into sorted prefix [0..${i - 1}].`,
        line: 'outer-loop',
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
      }),
    )

    const key = arr[i]
    const keyId = ids[i]

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...prefix, [i]: 'active' },
        labels: { ...prefixLabels, [i]: 'key slot' },
        note: `Lift key = arr[${i}] (${key}).`,
        line: 'pick-key',
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        liftedKey: { value: key, fromIndex: i },
      }),
    )

    let j = i - 1
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...prefix, [j]: 'compare' },
        labels: { ...prefixLabels, [j]: `j=${j}` },
        note: `Initialize j = ${j} to scan leftward.`,
        line: 'init-j',
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        liftedKey: { value: key, fromIndex: i },
      }),
    )

    while (j >= 0) {
      comparisons += 1
      const greater = arr[j] > key

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { ...prefix, [j]: 'compare' },
          labels: { ...prefixLabels, [j]: `j=${j}` },
          note: `Check j = ${j} >= 0 and arr[${j}] (${arr[j]}) > key (${key}) -> ${greater ? 'true, shift right' : 'false, stop'}.`,
          line: 'while-cond',
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          liftedKey: { value: key, fromIndex: i },
        }),
      )

      if (!greater) break

      arr[j + 1] = arr[j]
      ;[ids[j], ids[j + 1]] = [ids[j + 1], ids[j]]
      writes += 1

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { ...prefix, [j]: 'shift', [j + 1]: 'shift' },
          labels: { ...prefixLabels, [j]: 'from', [j + 1]: `← ${arr[j + 1]}` },
          note: `Shift arr[${j}] (${arr[j]}) right into arr[${j + 1}].`,
          line: 'shift',
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          liftedKey: { value: key, fromIndex: i },
        }),
      )

      j -= 1
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: j >= 0 ? { ...prefix, [j]: 'compare' } : prefix,
          labels: j >= 0 ? { ...prefixLabels, [j]: `j=${j}` } : prefixLabels,
          note: `Decrement j to ${j}.`,
          line: 'dec-j',
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          liftedKey: { value: key, fromIndex: i },
        }),
      )
    }

    if (j < 0) {
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: prefix,
          labels: prefixLabels,
          note: 'j = -1 (< 0): loop stops at start of array.',
          line: 'while-cond',
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          liftedKey: { value: key, fromIndex: i },
        }),
      )
    }

    arr[j + 1] = key
    ids[j + 1] = keyId
    writes += 1

    const updatedPrefix = {}
    const updatedLabels = {}
    for (let k = 0; k <= i; k += 1) {
      updatedPrefix[k] = 'done'
      updatedLabels[k] = 'sorted'
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...updatedPrefix, [j + 1]: 'active' },
        labels: { ...updatedLabels, [j + 1]: `key=${key}` },
        note: `Insert key (${key}) at arr[${j + 1}].`,
        line: 'insert-key',
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        liftedKey: null,
      }),
    )
  }

  const allDone = buildSortedState(allSortedIndices(n))
  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Outer loop condition i < ${n} is false (i = ${Math.max(1, n)}), so insertion sort loop ends.`,
      line: 'outer-loop',
      comparisons,
      swaps: writes,
      mutationKind: 'writes',
    }),
  )

  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Insertion sort complete. Array sorted in ${comparisons} comparisons and ${writes} writes.`,
      line: 'close',
      comparisons,
      swaps: writes,
      mutationKind: 'writes',
    }),
  )

  return steps
}

export function mergeSortSteps(inputArray) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, i) => i)
  const steps = []
  let comparisons = 0
  let writes = 0

  function merge(low, mid, high) {
    const mergeLabel = `merge(${low}, ${mid}, ${high})`
    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `Enter ${mergeLabel}.`,
        line: 'merge-sig',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
      }),
    )

    const temp = []
    const tempIds = []
    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${mergeLabel}: create temporary buffer temp[] for [${low}..${high}].`,
        line: 'temp-init',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
        tempRow: { low, values: [] },
      }),
    )

    let i = low
    let j = mid + 1
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { [i]: 'active', [j]: 'active' },
        labels: { [i]: `i=${i}`, [j]: `j=${j}` },
        note: `${mergeLabel}: set merge pointers i = ${i} (left) and j = ${j} (right).`,
        line: 'merge-ptrs',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
        tempRow: { low, values: temp },
      }),
    )

    while (i <= mid && j <= high) {
      comparisons += 1
      const takeLeft = arr[i] <= arr[j]

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { [i]: 'compare', [j]: 'compare' },
          labels: { [i]: `i=${i}`, [j]: `j=${j}` },
          note: `${mergeLabel}: compare arr[${i}] (${arr[i]}) <= arr[${j}] (${arr[j]}) -> ${takeLeft ? `take left (${arr[i]})` : `take right (${arr[j]})`}.`,
          line: 'merge-both-cond',
          callLabel: mergeLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: { low, mid, high },
          tempRow: { low, values: temp },
        }),
      )

      const chosenIdx = takeLeft ? i : j
      temp.push(arr[chosenIdx])
      tempIds.push(ids[chosenIdx])
      writes += 1

      if (takeLeft) {
        i += 1
      } else {
        j += 1
      }

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { [chosenIdx]: 'active' },
          labels: { [chosenIdx]: 'picked' },
          note: `${mergeLabel}: push ${temp.at(-1)} to temp[].`,
          line: 'merge-both-push',
          callLabel: mergeLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: { low, mid, high },
          tempRow: { low, values: temp, activeIndex: temp.length - 1 },
        }),
      )
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${mergeLabel}: while (i <= mid && j <= high) is false (i=${i}, j=${j}).`,
        line: 'merge-both-cond',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
        tempRow: { low, values: temp },
      }),
    )

    while (i <= mid) {
      temp.push(arr[i])
      tempIds.push(ids[i])
      writes += 1
      const pickedIdx = i
      i += 1
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { [pickedIdx]: 'active' },
          labels: { [pickedIdx]: 'left rem' },
          note: `${mergeLabel}: copy remaining left element arr[${pickedIdx}] (${temp.at(-1)}) to temp[].`,
          line: 'merge-left',
          callLabel: mergeLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: { low, mid, high },
          tempRow: { low, values: temp, activeIndex: temp.length - 1 },
        }),
      )
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${mergeLabel}: while (i <= mid) is false (i=${i} > ${mid}).`,
        line: 'merge-left',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
        tempRow: { low, values: temp },
      }),
    )

    while (j <= high) {
      temp.push(arr[j])
      tempIds.push(ids[j])
      writes += 1
      const pickedIdx = j
      j += 1
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: { [pickedIdx]: 'active' },
          labels: { [pickedIdx]: 'right rem' },
          note: `${mergeLabel}: copy remaining right element arr[${pickedIdx}] (${temp.at(-1)}) to temp[].`,
          line: 'merge-right',
          callLabel: mergeLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: { low, mid, high },
          tempRow: { low, values: temp, activeIndex: temp.length - 1 },
        }),
      )
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${mergeLabel}: while (j <= high) is false (j=${j} > ${high}).`,
        line: 'merge-right',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
        tempRow: { low, values: temp },
      }),
    )

    for (let k = 0; k < temp.length; k += 1) {
      steps.push(
        createSortStep({
          array: arr,
          ids,
          note: `${mergeLabel}: copy-back loop k = ${k} (< ${temp.length}).`,
          line: 'copy-loop',
          callLabel: mergeLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: { low, mid, high },
          tempRow: { low, values: temp, activeIndex: k },
        }),
      )

      arr[low + k] = temp[k]
      const targetId = tempIds[k]
      const currentPos = ids.indexOf(targetId)
      if (currentPos !== -1 && currentPos !== low + k) {
        ;[ids[low + k], ids[currentPos]] = [ids[currentPos], ids[low + k]]
      } else {
        ids[low + k] = targetId
      }
      writes += 1

      const highlights = {}
      const labels = {}
      for (let m = 0; m <= k; m += 1) {
        highlights[low + m] = m === k ? 'shift' : 'done'
        labels[low + m] = m === k ? `← ${temp[m]}` : 'merged'
      }

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights,
          labels,
          note: `${mergeLabel}: copy back arr[${low + k}] = temp[${k}] (${temp[k]}).`,
          line: 'copy-write',
          callLabel: mergeLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: { low, mid, high },
          tempRow: { low, values: temp, activeIndex: k },
        }),
      )
    }

    const mergedDone = {}
    const mergedLabels = {}
    for (let idx = low; idx <= high; idx += 1) {
      mergedDone[idx] = 'done'
      mergedLabels[idx] = 'merged'
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: mergedDone,
        labels: mergedLabels,
        note: `${mergeLabel}: copy-back loop k < ${temp.length} is false; range [${low}..${high}] merged.`,
        line: 'copy-loop',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, high },
      }),
    )

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: mergedDone,
        labels: mergedLabels,
        note: `${mergeLabel} returns.`,
        line: 'merge-close',
        callLabel: mergeLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, high },
      }),
    )
  }

  function sort(low, high) {
    const sortLabel = `mergeSort(${low}, ${high})`
    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `Call ${sortLabel}.`,
        line: 'sort-sig',
        callLabel: sortLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: low <= high ? { low, high } : null,
      }),
    )

    if (low >= high) {
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: low === high && low >= 0 && low < n ? { [low]: 'done' } : {},
          labels: low === high && low >= 0 && low < n ? { [low]: 'base' } : {},
          note: `${sortLabel}: base case low (${low}) >= high (${high}) is true, so return.`,
          line: 'base-case',
          callLabel: sortLabel,
          comparisons,
          swaps: writes,
          mutationKind: 'writes',
          range: low === high ? { low, high } : null,
        }),
      )
      return
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${sortLabel}: base case ${low} >= ${high} is false; continue splitting.`,
        line: 'base-case',
        callLabel: sortLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, high },
      }),
    )

    const mid = low + Math.floor((high - low) / 2)
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { [mid]: 'active' },
        labels: { [mid]: `mid=${mid}` },
        note: `${sortLabel}: split [${low}..${high}] at mid = ${mid}.`,
        line: 'split-mid',
        callLabel: sortLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
      }),
    )

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${sortLabel}: recurse on left half mergeSort(${low}, ${mid}).`,
        line: 'recurse-left',
        callLabel: sortLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, high: mid },
      }),
    )
    sort(low, mid)

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${sortLabel}: recurse on right half mergeSort(${mid + 1}, ${high}).`,
        line: 'recurse-right',
        callLabel: sortLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low: mid + 1, high },
      }),
    )
    sort(mid + 1, high)

    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: `${sortLabel}: call merge(${low}, ${mid}, ${high}).`,
        line: 'call-merge',
        callLabel: sortLabel,
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
        range: { low, mid, high },
      }),
    )
    merge(low, mid, high)
  }

  if (n > 0) {
    sort(0, n - 1)
  } else {
    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: 'Call mergeSort(arr, low = 0, high = -1).',
        line: 'sort-sig',
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
      }),
    )
    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: 'Base case low (0) >= high (-1): empty array is already sorted.',
        line: 'base-case',
        comparisons,
        swaps: writes,
        mutationKind: 'writes',
      }),
    )
  }

  const allDone = buildSortedState(allSortedIndices(n))
  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Merge sort complete. Array sorted in ${comparisons} comparisons and ${writes} writes.`,
      line: 'sort-close',
      comparisons,
      swaps: writes,
      mutationKind: 'writes',
    }),
  )

  return steps
}

function buildQuickLabels(i, j, high, settled) {
  const map = new Map()
  const add = (idx, text) => {
    if (idx === null || idx === undefined || idx < 0) return
    const list = map.get(idx) ?? []
    list.push(text)
    map.set(idx, list)
  }
  for (const s of settled) {
    add(s, 'fixed')
  }
  if (i !== null && !settled.has(i)) add(i, 'i')
  if (j !== null && !settled.has(j)) add(j, 'j')
  if (high !== null && !settled.has(high)) add(high, 'pivot')
  const labels = {}
  for (const [idx, items] of map.entries()) {
    labels[idx] = items.join(' · ')
  }
  return labels
}

export function quickSortSteps(inputArray) {
  const arr = [...inputArray]
  const n = arr.length
  const ids = arr.map((_, i) => i)
  const steps = []
  let comparisons = 0
  let swaps = 0
  const settled = new Set()

  function partition(low, high) {
    const partLabel = `partition(${low}, ${high})`
    const base = buildSortedState(settled)
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: base.highlights,
        labels: base.labels,
        note: `Enter ${partLabel}.`,
        line: 'part-sig',
        callLabel: partLabel,
        comparisons,
        swaps,
        range: { low, high },
      }),
    )

    const pivot = arr[high]
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...base.highlights, [high]: 'active' },
        labels: buildQuickLabels(null, null, high, settled),
        note: `${partLabel}: select pivot = arr[${high}] (${pivot}).`,
        line: 'pick-pivot',
        callLabel: partLabel,
        comparisons,
        swaps,
        range: { low, high },
      }),
    )

    let i = low
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...base.highlights, [high]: 'active' },
        labels: buildQuickLabels(i, null, high, settled),
        note: `${partLabel}: set boundary pointer i = ${i}.`,
        line: 'init-i',
        callLabel: partLabel,
        comparisons,
        swaps,
        range: { low, high },
      }),
    )

    for (let j = low; j < high; j += 1) {
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: {
            ...base.highlights,
            [high]: 'active',
            [j]: 'compare',
          },
          labels: buildQuickLabels(i, j, high, settled),
          note: `${partLabel}: scan j = ${j} (< ${high}).`,
          line: 'part-loop',
          callLabel: partLabel,
          comparisons,
          swaps,
          range: { low, high },
        }),
      )

      comparisons += 1
      const lessThanPivot = arr[j] < pivot

      if (lessThanPivot) {
        const swapNeeded = i !== j
        if (swapNeeded) {
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          ;[ids[i], ids[j]] = [ids[j], ids[i]]
          swaps += 1
        }
        const prevI = i
        i += 1

        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: {
              ...base.highlights,
              [high]: 'active',
              [prevI]: swapNeeded ? 'shift' : 'compare',
              [j]: swapNeeded ? 'shift' : 'compare',
            },
            labels: buildQuickLabels(prevI, j, high, settled),
            note: swapNeeded
              ? `${partLabel}: arr[${j}] (${arr[prevI]}) < pivot (${pivot}), swap arr[${prevI}] and arr[${j}], i -> ${i}.`
              : `${partLabel}: arr[${j}] (${arr[j]}) < pivot (${pivot}), i == j (${prevI}), i -> ${i}.`,
            line: 'part-compare-swap',
            callLabel: partLabel,
            comparisons,
            swaps,
            range: { low, high },
          }),
        )
      } else {
        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: {
              ...base.highlights,
              [high]: 'active',
              [j]: 'compare',
            },
            labels: buildQuickLabels(i, j, high, settled),
            note: `${partLabel}: arr[${j}] (${arr[j]}) >= pivot (${pivot}); i stays at ${i}.`,
            line: 'part-compare-swap',
            callLabel: partLabel,
            comparisons,
            swaps,
            range: { low, high },
          }),
        )
      }
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: { ...base.highlights, [high]: 'active' },
        labels: buildQuickLabels(i, null, high, settled),
        note: `${partLabel}: loop condition j < ${high} is false (j = ${high}), so loop ends.`,
        line: 'part-loop',
        callLabel: partLabel,
        comparisons,
        swaps,
        range: { low, high },
      }),
    )

    if (i !== high) {
      ;[arr[i], arr[high]] = [arr[high], arr[i]]
      ;[ids[i], ids[high]] = [ids[high], ids[i]]
      swaps += 1
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: {
          ...base.highlights,
          [i]: i !== high ? 'shift' : 'active',
          ...(i !== high ? { [high]: 'shift' } : {}),
        },
        labels: { ...base.labels, [i]: 'pivot swap' },
        note:
          i !== high
            ? `${partLabel}: swap pivot arr[${high}] (${pivot}) into final slot i = ${i}.`
            : `${partLabel}: pivot arr[${high}] (${pivot}) is already at i = ${i}.`,
        line: 'place-pivot',
        callLabel: partLabel,
        comparisons,
        swaps,
        range: { low, high },
      }),
    )

    settled.add(i)
    const afterPlace = buildSortedState(settled)
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: afterPlace.highlights,
        labels: { ...afterPlace.labels, [i]: 'pivot fixed' },
        note: `${partLabel} returns p = ${i} (value ${arr[i]} is fixed).`,
        line: 'part-return',
        callLabel: partLabel,
        comparisons,
        swaps,
        range: { low, high },
      }),
    )

    return i
  }

  function sort(low, high) {
    const entryLabel = `quickSort(${low}, ${high})`
    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: buildSortedState(settled).highlights,
        labels: buildSortedState(settled).labels,
        note: `Call ${entryLabel}.`,
        line: 'qs-sig',
        callLabel: entryLabel,
        comparisons,
        swaps,
        range: low <= high ? { low, high } : null,
      }),
    )

    let l = low
    let h = high

    while (l < h) {
      const curLabel = `quickSort(${l}, ${h})`
      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: buildSortedState(settled).highlights,
          labels: buildSortedState(settled).labels,
          note: `${curLabel}: while (low < high) is true (${l} < ${h}).`,
          line: 'qs-while',
          callLabel: curLabel,
          comparisons,
          swaps,
          range: { low: l, high: h },
        }),
      )

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: buildSortedState(settled).highlights,
          labels: buildSortedState(settled).labels,
          note: `${curLabel}: call partition(${l}, ${h}).`,
          line: 'qs-partition',
          callLabel: curLabel,
          comparisons,
          swaps,
          range: { low: l, high: h },
        }),
      )

      const p = partition(l, h)
      const leftSize = p - l
      const rightSize = h - p

      steps.push(
        createSortStep({
          array: arr,
          ids,
          highlights: buildSortedState(settled).highlights,
          labels: buildSortedState(settled).labels,
          note: `${curLabel}: compare partition sizes left (${leftSize}) vs right (${rightSize}).`,
          line: 'qs-branch',
          callLabel: curLabel,
          comparisons,
          swaps,
          range: { low: l, high: h },
        }),
      )

      if (leftSize < rightSize) {
        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: buildSortedState(settled).highlights,
            labels: buildSortedState(settled).labels,
            note: `${curLabel}: left side is smaller (${leftSize} < ${rightSize}); recurse quickSort(${l}, ${p - 1}).`,
            line: 'qs-recurse-left',
            callLabel: curLabel,
            comparisons,
            swaps,
            range: l <= p - 1 ? { low: l, high: p - 1 } : null,
          }),
        )
        sort(l, p - 1)
        l = p + 1
        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: buildSortedState(settled).highlights,
            labels: buildSortedState(settled).labels,
            note: `${curLabel}: tail-iterate right side, set low = ${l}.`,
            line: 'qs-tail-right',
            callLabel: `quickSort(${l}, ${h})`,
            comparisons,
            swaps,
            range: l <= h ? { low: l, high: h } : null,
          }),
        )
      } else {
        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: buildSortedState(settled).highlights,
            labels: buildSortedState(settled).labels,
            note: `${curLabel}: right side is smaller or equal (${rightSize} <= ${leftSize}); recurse quickSort(${p + 1}, ${h}).`,
            line: 'qs-recurse-right',
            callLabel: curLabel,
            comparisons,
            swaps,
            range: p + 1 <= h ? { low: p + 1, high: h } : null,
          }),
        )
        sort(p + 1, h)
        h = p - 1
        steps.push(
          createSortStep({
            array: arr,
            ids,
            highlights: buildSortedState(settled).highlights,
            labels: buildSortedState(settled).labels,
            note: `${curLabel}: tail-iterate left side, set high = ${h}.`,
            line: 'qs-tail-left',
            callLabel: `quickSort(${l}, ${h})`,
            comparisons,
            swaps,
            range: l <= h ? { low: l, high: h } : null,
          }),
        )
      }
    }

    if (l === h && l >= 0 && l < n) {
      settled.add(l)
    }

    steps.push(
      createSortStep({
        array: arr,
        ids,
        highlights: buildSortedState(settled).highlights,
        labels: buildSortedState(settled).labels,
        note: `quickSort(${l}, ${h}): while (low < high) is false (${l} < ${h} is false); return.`,
        line: 'qs-while',
        callLabel: `quickSort(${l}, ${h})`,
        comparisons,
        swaps,
        range: null,
      }),
    )
  }

  if (n > 0) {
    sort(0, n - 1)
  } else {
    steps.push(
      createSortStep({
        array: arr,
        ids,
        note: 'Call quickSort(arr, low = 0, high = -1).',
        line: 'qs-sig',
        comparisons,
        swaps,
      }),
    )
  }

  const allDone = buildSortedState(allSortedIndices(n))
  steps.push(
    createSortStep({
      array: arr,
      ids,
      highlights: allDone.highlights,
      labels: allDone.labels,
      note: `Quick sort complete. Array sorted in ${comparisons} comparisons and ${swaps} swaps.`,
      line: 'qs-close',
      comparisons,
      swaps,
    }),
  )

  return steps
}
