export const LINKED_LIST_MAX_NODES = 8

export function buildNodes(values, { doubly = false, prefix = 'n' } = {}) {
  return values.map((value, idx) => ({
    id: `${prefix}-${idx}`,
    value,
    nextId: idx < values.length - 1 ? `${prefix}-${idx + 1}` : null,
    prevId: doubly && idx > 0 ? `${prefix}-${idx - 1}` : null,
  }))
}

export function extractListValues(nodes, headId) {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const values = []
  const visited = new Set()
  let curId = headId
  while (curId && !visited.has(curId)) {
    visited.add(curId)
    const node = byId.get(curId)
    if (!node) break
    values.push(node.value)
    curId = node.nextId
  }
  return values
}

function cloneNodes(nodes) {
  return nodes.map((n) => ({ ...n }))
}

function createStep({
  nodes,
  headId,
  tailId = null,
  doubly = false,
  pointers = {},
  highlights = {},
  statusTag = null,
  note,
  line,
  resultValue = null,
}) {
  return {
    nodes: cloneNodes(nodes),
    headId,
    tailId,
    doubly,
    pointers: { ...pointers },
    highlights: { ...highlights },
    statusTag: statusTag ? { ...statusTag } : null,
    note,
    line,
    resultValue,
  }
}

export function traverseListSteps(inputValues) {
  const values = [...inputValues]
  const nodes = buildNodes(values)
  const headId = nodes[0]?.id ?? null
  const steps = []

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: headId ? { [headId]: 'cur' } : {},
      note:
        nodes.length === 0
          ? 'Start traverse(head): list is empty (head == nullptr).'
          : `Start traverse(head): initialize cur = head (${nodes[0].value}).`,
      line: 'trav-sig',
    }),
  )

  if (nodes.length === 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        statusTag: { tone: 'neutral', text: 'head -> NULL' },
        note: 'Loop condition cur != nullptr is false immediately. Zero nodes visited.',
        line: 'trav-loop',
      }),
    )
    steps.push(
      createStep({
        nodes,
        headId,
        note: 'Traversal complete (empty list).',
        line: 'trav-close',
      }),
    )
    return steps
  }

  const visitedHighlights = {}
  const visitedValues = []

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i]
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [node.id]: 'cur' },
        highlights: { ...visitedHighlights, [node.id]: 'compare' },
        note: `Check cur != nullptr at node ${node.value}: true.`,
        line: 'trav-loop',
      }),
    )

    visitedValues.push(node.value)
    visitedHighlights[node.id] = 'done'

    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [node.id]: 'cur' },
        highlights: { ...visitedHighlights, [node.id]: 'active' },
        statusTag: { tone: 'cobalt', text: `Output: ${visitedValues.join(' ')}` },
        note: `Print cur->data (${node.value}) and follow cur = cur->next.`,
        line: 'trav-print',
      }),
    )
  }

  steps.push(
    createStep({
      nodes,
      headId,
      highlights: visitedHighlights,
      statusTag: { tone: 'emerald', text: `Visited ${nodes.length} node(s)` },
      note: 'cur reached nullptr (cur != nullptr is false), so traversal loop ends.',
      line: 'trav-loop',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      highlights: visitedHighlights,
      statusTag: { tone: 'emerald', text: `Visited ${nodes.length} node(s)` },
      note: `Traversal complete: ${visitedValues.join(' ')}.`,
      line: 'trav-close',
    }),
  )

  return steps
}

export function searchListSteps(inputValues, target) {
  const values = [...inputValues]
  const nodes = buildNodes(values)
  const headId = nodes[0]?.id ?? null
  const steps = []

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: headId ? { [headId]: 'it' } : {},
      note: `Start search(list, target = ${target}) on std::forward_list.`,
      line: 'search-sig',
    }),
  )

  const checkedHighlights = {}

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i]
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [node.id]: 'it' },
        highlights: { ...checkedHighlights, [node.id]: 'active' },
        note: `Happening inside std::find(): iterator it points to node ${node.value} (index ${i}).`,
        line: 'search-find',
      }),
    )

    if (node.value === target) {
      steps.push(
        createStep({
          nodes,
          headId,
          pointers: { [node.id]: 'it' },
          highlights: { ...checkedHighlights, [node.id]: 'done' },
          statusTag: { tone: 'emerald', text: `it -> ${node.value}` },
          note: `Happening inside std::find(): *it (${node.value}) == ${target}. Iterator stops here.`,
          line: 'search-find',
        }),
      )
      steps.push(
        createStep({
          nodes,
          headId,
          pointers: { [node.id]: 'it' },
          highlights: { ...checkedHighlights, [node.id]: 'done' },
          note: 'Check if (it == list.end()): false, target was found.',
          line: 'search-check',
        }),
      )
      steps.push(
        createStep({
          nodes,
          headId,
          pointers: { [node.id]: 'it' },
          highlights: { ...checkedHighlights, [node.id]: 'done' },
          statusTag: { tone: 'emerald', text: `Found at index ${i}` },
          note: `std::distance(list.begin(), it) returns index ${i}.`,
          line: 'search-return',
          resultValue: i,
        }),
      )
      return steps
    }

    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [node.id]: 'it' },
        highlights: { ...checkedHighlights, [node.id]: 'compare' },
        note: `Happening inside std::find(): *it (${node.value}) != ${target}; advance iterator.`,
        line: 'search-find',
      }),
    )
    checkedHighlights[node.id] = 'out'
  }

  steps.push(
    createStep({
      nodes,
      headId,
      highlights: checkedHighlights,
      note: 'Happening inside std::find(): reached list.end() without a match.',
      line: 'search-find',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      highlights: checkedHighlights,
      statusTag: { tone: 'rose', text: 'Not found (-1)' },
      note: `if (it == list.end()) is true. Target ${target} not found; returning -1.`,
      line: 'search-check',
      resultValue: -1,
    }),
  )

  return steps
}

export function insertListSteps(inputValues, index, value) {
  const values = [...inputValues]
  const nodes = buildNodes(values)
  let headId = nodes[0]?.id ?? null
  const steps = []

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: headId ? { [headId]: 'head' } : {},
      note: `Start insertAt(list, index = ${index}, value = ${value}).`,
      line: 'ins-sig',
    }),
  )

  if (!Number.isInteger(index) || index < 0 || index > nodes.length) {
    steps.push(
      createStep({
        nodes,
        headId,
        statusTag: {
          tone: 'rose',
          text: !Number.isInteger(index) || index < 0 ? 'Invalid index' : 'Out of bounds',
        },
        note: `Bounds check fails: index ${index} is outside 0..${nodes.length}. Returning false.`,
        line: 'ins-bounds',
        resultValue: false,
      }),
    )
    return steps
  }

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: headId ? { [headId]: 'head' } : {},
      note: `Bounds check passes: 0 <= ${index} <= ${nodes.length}.`,
      line: 'ins-bounds',
    }),
  )

  if (index === 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: headId ? { [headId]: 'old head' } : {},
        note: 'prev = list.before_begin() (0 steps forward, directly before head).',
        line: 'ins-prev',
      }),
    )

    const newNode = {
      id: `ins-${nodes.length}`,
      value,
      nextId: headId,
      prevId: null,
    }
    const nextNodes = [newNode, ...nodes]
    headId = newNode.id

    steps.push(
      createStep({
        nodes: nextNodes,
        headId,
        pointers: { [newNode.id]: 'new head' },
        highlights: { [newNode.id]: 'active' },
        statusTag: { tone: 'cobalt', text: `Inserted ${value} at head` },
        note: `Happening inside list.insert_after(prev, ${value}): link new node before old head.`,
        line: 'ins-call',
      }),
    )

    steps.push(
      createStep({
        nodes: nextNodes,
        headId,
        highlights: { [newNode.id]: 'done' },
        statusTag: { tone: 'emerald', text: `Inserted ${value}` },
        note: `Inserted ${value} at position 0. Returning true.`,
        line: 'ins-return',
        resultValue: true,
      }),
    )
    return steps
  }

  let prevIdx = 0
  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [nodes[0].id]: 'prev' },
      highlights: { [nodes[0].id]: 'active' },
      note: `Happening inside std::next(list.before_begin(), ${index}): step to index 0 (${nodes[0].value}).`,
      line: 'ins-prev',
    }),
  )

  for (let i = 0; i < index - 1; i += 1) {
    prevIdx += 1
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[prevIdx].id]: 'prev' },
        highlights: { [nodes[prevIdx].id]: 'active' },
        note: `Happening inside std::next(): advance prev to node ${nodes[prevIdx].value} (index ${prevIdx}).`,
        line: 'ins-prev',
      }),
    )
  }

  const prevNode = nodes[prevIdx]
  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [prevNode.id]: 'prev' },
      highlights: { [prevNode.id]: 'compare' },
      note: `Iterator prev stopped at node ${prevNode.value} (index ${prevIdx}), right before position ${index}.`,
      line: 'ins-prev',
    }),
  )

  const newNode = {
    id: `ins-${nodes.length}`,
    value,
    nextId: prevNode.nextId,
    prevId: null,
  }
  const nextNodes = cloneNodes(nodes)
  nextNodes[prevIdx].nextId = newNode.id
  nextNodes.splice(prevIdx + 1, 0, newNode)

  steps.push(
    createStep({
      nodes: nextNodes,
      headId,
      pointers: { [prevNode.id]: 'prev', [newNode.id]: 'new' },
      highlights: { [prevNode.id]: 'active', [newNode.id]: 'active' },
      statusTag: { tone: 'cobalt', text: `Spliced ${value}` },
      note: `Happening inside list.insert_after(prev, ${value}): link ${prevNode.value} -> ${value} -> next.`,
      line: 'ins-call',
    }),
  )

  steps.push(
    createStep({
      nodes: nextNodes,
      headId,
      highlights: { [newNode.id]: 'done' },
      statusTag: { tone: 'emerald', text: `Inserted ${value} at ${index}` },
      note: `Insertion complete: ${value} is now at position ${index}. Returning true.`,
      line: 'ins-return',
      resultValue: true,
    }),
  )

  return steps
}

export function deleteListSteps(inputValues, index) {
  const values = [...inputValues]
  const nodes = buildNodes(values)
  let headId = nodes[0]?.id ?? null
  const steps = []

  steps.push(
    createStep({
      nodes,
      headId,
      note: `Start deleteAt(list, index = ${index}).`,
      line: 'del-sig',
    }),
  )

  if (nodes.length === 0 || !Number.isInteger(index) || index < 0 || index >= nodes.length) {
    steps.push(
      createStep({
        nodes,
        headId,
        statusTag: {
          tone: 'rose',
          text:
            nodes.length === 0
              ? 'List is empty'
              : !Number.isInteger(index) || index < 0
                ? 'Invalid index'
                : 'Out of bounds',
        },
        note:
          nodes.length === 0
            ? 'Cannot delete: list is empty (distance == 0). Returning false.'
            : `Bounds check fails: index ${index} is outside 0..${nodes.length - 1}. Returning false.`,
        line: 'del-bounds',
        resultValue: false,
      }),
    )
    return steps
  }

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [nodes[0].id]: 'head' },
      highlights: { [nodes[0].id]: 'active' },
      note: `Bounds check passes: 0 <= ${index} < ${nodes.length}.`,
      line: 'del-bounds',
    }),
  )

  if (index === 0) {
    const removedVal = nodes[0].value
    const nextHeadId = nodes[1]?.id ?? null
    const afterBypass = cloneNodes(nodes)

    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[0].id]: 'target' },
        highlights: { [nodes[0].id]: 'compare' },
        note: 'prev = list.before_begin() (directly before head node).',
        line: 'del-prev',
      }),
    )

    steps.push(
      createStep({
        nodes: afterBypass,
        headId: nextHeadId,
        pointers: nextHeadId
          ? { [nodes[0].id]: 'target', [nextHeadId]: 'new head' }
          : { [nodes[0].id]: 'target' },
        highlights: { [nodes[0].id]: 'shift' },
        statusTag: { tone: 'rose', text: `Unlinking ${removedVal}` },
        note: `Happening inside list.erase_after(prev): unlink head (${removedVal}) and advance front.`,
        line: 'del-call',
      }),
    )

    const remaining = cloneNodes(nodes.slice(1))
    steps.push(
      createStep({
        nodes: remaining,
        headId: nextHeadId,
        highlights: remaining[0] ? { [remaining[0].id]: 'done' } : {},
        statusTag: { tone: 'emerald', text: `Deleted ${removedVal}` },
        note: `Happening inside list.erase_after(prev): removed node ${removedVal}.`,
        line: 'del-call',
      }),
    )

    steps.push(
      createStep({
        nodes: remaining,
        headId: nextHeadId,
        highlights: remaining[0] ? { [remaining[0].id]: 'done' } : {},
        statusTag: { tone: 'emerald', text: `Deleted ${removedVal}` },
        note:
          remaining.length === 0
            ? 'List is now empty (head -> NULL). Returning true.'
            : `New head is ${remaining[0].value}. Returning true.`,
        line: 'del-return',
        resultValue: true,
      }),
    )
    return steps
  }

  let prevIdx = 0
  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [nodes[0].id]: 'prev' },
      highlights: { [nodes[0].id]: 'active' },
      note: `Happening inside std::next(list.before_begin(), ${index}): step to index 0 (${nodes[0].value}).`,
      line: 'del-prev',
    }),
  )

  for (let i = 0; i < index - 1; i += 1) {
    prevIdx += 1
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[prevIdx].id]: 'prev' },
        highlights: { [nodes[prevIdx].id]: 'active' },
        note: `Happening inside std::next(): advance prev to node ${nodes[prevIdx].value} (index ${prevIdx}).`,
        line: 'del-prev',
      }),
    )
  }

  const prevNode = nodes[prevIdx]
  const targetIdx = prevIdx + 1
  const targetNode = nodes[targetIdx]

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [prevNode.id]: 'prev', [targetNode.id]: 'target' },
      highlights: { [prevNode.id]: 'active', [targetNode.id]: 'shift' },
      note: `prev points to ${prevNode.value}; next node (${targetNode.value} at index ${targetIdx}) will be erased.`,
      line: 'del-prev',
    }),
  )

  const bypassed = cloneNodes(nodes)
  bypassed[prevIdx].nextId = targetNode.nextId

  steps.push(
    createStep({
      nodes: bypassed,
      headId,
      pointers: { [prevNode.id]: 'prev', [targetNode.id]: 'target' },
      highlights: { [prevNode.id]: 'active', [targetNode.id]: 'shift' },
      statusTag: { tone: 'rose', text: `Bypassing ${targetNode.value}` },
      note: `Happening inside list.erase_after(prev): relink ${prevNode.value}->next past ${targetNode.value}.`,
      line: 'del-call',
    }),
  )

  const finalNodes = cloneNodes(bypassed.filter((n) => n.id !== targetNode.id))
  steps.push(
    createStep({
      nodes: finalNodes,
      headId,
      highlights: { [prevNode.id]: 'done' },
      statusTag: { tone: 'emerald', text: `Deleted ${targetNode.value}` },
      note: `Happening inside list.erase_after(prev): erased node ${targetNode.value}.`,
      line: 'del-call',
    }),
  )

  steps.push(
    createStep({
      nodes: finalNodes,
      headId,
      highlights: { [prevNode.id]: 'done' },
      statusTag: { tone: 'emerald', text: `Deleted ${targetNode.value}` },
      note: `List length is now ${finalNodes.length}. Returning true.`,
      line: 'del-return',
      resultValue: true,
    }),
  )

  return steps
}

export function reverseListSteps(inputValues) {
  const values = [...inputValues]
  const nodes = buildNodes(values)
  let headId = nodes[0]?.id ?? null
  const steps = []

  steps.push(
    createStep({
      nodes,
      headId,
      note: `Start reverseList(list) on ${nodes.length} node(s).`,
      line: 'rev-sig',
    }),
  )

  let prevIdx = -1
  let curIdx = nodes.length > 0 ? 0 : -1

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: curIdx >= 0 ? { [nodes[curIdx].id]: 'cur' } : {},
      note:
        curIdx >= 0
          ? `Happening inside list.reverse(): start with prev = nullptr, cur = head (${nodes[0].value}).`
          : 'Happening inside list.reverse(): list is empty, nothing to reverse.',
      line: 'rev-call',
    }),
  )

  const working = cloneNodes(nodes)

  while (curIdx >= 0 && curIdx < working.length) {
    const curNode = working[curIdx]
    const nextIdx = curIdx + 1 < working.length ? curIdx + 1 : -1

    const loopPtrs = {}
    if (prevIdx >= 0) loopPtrs[working[prevIdx].id] = 'prev'
    loopPtrs[curNode.id] = 'cur'

    const nextPtrs = { ...loopPtrs }
    if (nextIdx >= 0) nextPtrs[working[nextIdx].id] = 'next'

    steps.push(
      createStep({
        nodes: working,
        headId,
        pointers: nextPtrs,
        highlights: {
          [curNode.id]: 'active',
          ...(nextIdx >= 0 ? { [working[nextIdx].id]: 'compare' } : {}),
        },
        note:
          nextIdx >= 0
            ? `Happening inside list.reverse(): save next (${working[nextIdx].value}) before flipping ${curNode.value}->next.`
            : `Happening inside list.reverse(): next is nullptr before flipping ${curNode.value}->next.`,
        line: 'rev-call',
      }),
    )

    working[curIdx].nextId = prevIdx >= 0 ? working[prevIdx].id : null

    steps.push(
      createStep({
        nodes: working,
        headId,
        pointers: nextPtrs,
        highlights: {
          [curNode.id]: 'shift',
          ...(prevIdx >= 0 ? { [working[prevIdx].id]: 'done' } : {}),
        },
        statusTag: {
          tone: 'cobalt',
          text:
            prevIdx >= 0
              ? `${curNode.value}->next = ${working[prevIdx].value}`
              : `${curNode.value}->next = NULL`,
        },
        note:
          prevIdx >= 0
            ? `Happening inside list.reverse(): flip link so ${curNode.value} points back to ${working[prevIdx].value}.`
            : `Happening inside list.reverse(): flip link so ${curNode.value} points to nullptr.`,
        line: 'rev-call',
      }),
    )

    prevIdx = curIdx
    curIdx = nextIdx
    const advancePtrs = { [working[prevIdx].id]: 'prev' }
    if (curIdx >= 0) {
      advancePtrs[working[curIdx].id] = 'cur'
    }

    steps.push(
      createStep({
        nodes: working,
        headId,
        pointers: advancePtrs,
        highlights: { [working[prevIdx].id]: 'done' },
        note:
          curIdx >= 0
            ? `Happening inside list.reverse(): advance prev to ${working[prevIdx].value} and cur to ${working[curIdx].value}.`
            : `Happening inside list.reverse(): advance prev to ${working[prevIdx].value}; cur reached nullptr.`,
        line: 'rev-call',
      }),
    )
  }

  headId = prevIdx >= 0 ? working[prevIdx].id : null
  const allDone = {}
  for (const node of working) {
    allDone[node.id] = 'done'
  }

  steps.push(
    createStep({
      nodes: working,
      headId,
      pointers: headId ? { [headId]: 'new head' } : {},
      highlights: allDone,
      statusTag: { tone: 'emerald', text: 'Reversed' },
      note:
        headId
          ? `list.reverse() complete: new front is ${working[prevIdx].value}.`
          : 'list.reverse() complete on empty list.',
      line: 'rev-close',
    }),
  )

  return steps
}

export function doublyDemoBuildAndWalkSteps(inputValues) {
  const values = [...inputValues]
  const built = buildNodes(values, { doubly: true, prefix: 'd' })
  const headId = built[0]?.id ?? null
  const tailId = built.at(-1)?.id ?? null

  const forwardSteps = doublyWalkSteps(values, 'forward', {
    nodesOverride: built,
    headIdOverride: headId,
    tailIdOverride: tailId,
  })
  const backwardSteps = doublyWalkSteps(values, 'backward', {
    nodesOverride: built,
    headIdOverride: headId,
    tailIdOverride: tailId,
  })

  return [...forwardSteps, ...backwardSteps]
}

export function doublyWalkSteps(
  inputValues,
  direction = 'forward',
  { nodesOverride, headIdOverride, tailIdOverride } = {},
) {
  const values = [...inputValues]
  const nodes = nodesOverride ? cloneNodes(nodesOverride) : buildNodes(values, { doubly: true, prefix: 'd' })
  const headId = headIdOverride !== undefined ? headIdOverride : (nodes[0]?.id ?? null)
  const tailId =
    tailIdOverride !== undefined
      ? tailIdOverride
      : (nodes.at(-1)?.id ?? null)
  const steps = []
  const isForward = direction === 'forward'

  steps.push(
    createStep({
      nodes,
      headId,
      tailId,
      doubly: true,
      pointers: isForward
        ? headId
          ? { [headId]: 'cur' }
          : {}
        : tailId
          ? { [tailId]: 'cur' }
          : {},
      note: isForward
        ? nodes.length === 0
          ? 'traverseForward(head): head is nullptr.'
          : `traverseForward(head): start cur = head (${nodes[0].value}).`
        : nodes.length === 0
          ? 'traverseBackward(tail): tail is nullptr.'
          : `traverseBackward(tail): start cur = tail (${nodes.at(-1).value}).`,
      line: isForward ? 'd-fwd-sig' : 'd-bwd-sig',
    }),
  )

  if (nodes.length === 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        tailId,
        doubly: true,
        statusTag: { tone: 'neutral', text: 'Empty list' },
        note: 'List is empty; zero nodes visited.',
        line: isForward ? 'd-fwd-loop' : 'd-bwd-loop',
      }),
    )
    return steps
  }

  const visited = {}
  const order = []
  const indices = isForward
    ? nodes.map((_, i) => i)
    : nodes.map((_, i) => nodes.length - 1 - i)

  for (const idx of indices) {
    const node = nodes[idx]
    order.push(node.value)
    visited[node.id] = 'done'

    steps.push(
      createStep({
        nodes,
        headId,
        tailId,
        doubly: true,
        pointers: { [node.id]: 'cur' },
        highlights: { ...visited, [node.id]: 'active' },
        statusTag: {
          tone: 'cobalt',
          text: `${isForward ? 'Forward' : 'Backward'}: ${order.join(' ')}`,
        },
        note: isForward
          ? `Print cur->data (${node.value}) and follow cur = cur->next.`
          : `Print cur->data (${node.value}) and follow cur = cur->prev.`,
        line: isForward ? 'd-fwd-print' : 'd-bwd-print',
      }),
    )
  }

  steps.push(
    createStep({
      nodes,
      headId,
      tailId,
      doubly: true,
      highlights: visited,
      statusTag: {
        tone: 'emerald',
        text: `${isForward ? 'Forward' : 'Backward'} done`,
      },
      note: 'cur reached nullptr, so loop ends.',
      line: isForward ? 'd-fwd-loop' : 'd-bwd-loop',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      tailId,
      doubly: true,
      highlights: visited,
      statusTag: {
        tone: 'emerald',
        text: `${isForward ? 'Forward' : 'Backward'} done`,
      },
      note: `${isForward ? 'Forward' : 'Backward'} walk complete: ${order.join(' ')}.`,
      line: isForward ? 'd-fwd-close' : 'd-bwd-close',
    }),
  )

  return steps
}
