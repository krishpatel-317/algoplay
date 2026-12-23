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
      note: `Start search(head, target = ${target}).`,
      line: 'search-sig',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: headId ? { [headId]: 'cur' } : {},
      note:
        nodes.length === 0
          ? 'Initialize index = 0; head is nullptr.'
          : `Initialize index = 0 and cur = head (${nodes[0].value}).`,
      line: 'search-index',
    }),
  )

  const checkedHighlights = {}

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i]
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [node.id]: 'cur' },
        highlights: { ...checkedHighlights, [node.id]: 'active' },
        note: `Loop index = ${i}: cur points to node ${node.value}.`,
        line: 'search-loop',
      }),
    )

    if (node.value === target) {
      steps.push(
        createStep({
          nodes,
          headId,
          pointers: { [node.id]: 'cur' },
          highlights: { ...checkedHighlights, [node.id]: 'done' },
          statusTag: { tone: 'emerald', text: `Found at index ${i}` },
          note: `Match! cur->data (${node.value}) == ${target}. Returning index ${i}.`,
          line: 'search-compare',
          resultValue: i,
        }),
      )
      return steps
    }

    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [node.id]: 'cur' },
        highlights: { ...checkedHighlights, [node.id]: 'compare' },
        note: `Compare cur->data (${node.value}) == ${target} -> false. Advance cur->next and ++index.`,
        line: 'search-compare',
      }),
    )
    checkedHighlights[node.id] = 'out'
  }

  steps.push(
    createStep({
      nodes,
      headId,
      highlights: checkedHighlights,
      note: 'cur != nullptr is false (cur reached nullptr), so search loop ends.',
      line: 'search-loop',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      highlights: checkedHighlights,
      statusTag: { tone: 'rose', text: 'Not found (-1)' },
      note: `Reached nullptr without finding ${target}. Returning -1.`,
      line: 'search-not-found',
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
      note: `Start insertAt(head, index = ${index}, value = ${value}).`,
      line: 'ins-sig',
    }),
  )

  if (!Number.isInteger(index) || index < 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        statusTag: { tone: 'rose', text: 'Invalid index' },
        note: `Index ${index} < 0 is invalid. Returning false.`,
        line: 'ins-neg',
        resultValue: false,
      }),
    )
    return steps
  }

  if (index === 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: headId ? { [headId]: 'old head' } : {},
        note: 'index == 0: allocate new head node pointing to current head.',
        line: 'ins-head-check',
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
        note: `Create Node{${value}, old head} and update head.`,
        line: 'ins-head-write',
      }),
    )

    steps.push(
      createStep({
        nodes: nextNodes,
        headId,
        highlights: { [newNode.id]: 'done' },
        statusTag: { tone: 'emerald', text: `Inserted ${value}` },
        note: `Inserted ${value} at index 0. Returning true.`,
        line: 'ins-head-return',
        resultValue: true,
      }),
    )
    return steps
  }

  if (nodes.length === 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        note: 'Set prev = head (nullptr).',
        line: 'ins-prev-init',
      }),
    )
    steps.push(
      createStep({
        nodes,
        headId,
        statusTag: { tone: 'rose', text: 'Out of bounds' },
        note: `prev is nullptr before reaching index ${index - 1}. Returning false.`,
        line: 'ins-null-check',
        resultValue: false,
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
      note: `Initialize prev = head (${nodes[0].value}) to walk to index ${index - 1}.`,
      line: 'ins-prev-init',
    }),
  )

  for (let i = 0; i < index - 1; i += 1) {
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[prevIdx].id]: 'prev' },
        highlights: { [nodes[prevIdx].id]: 'compare' },
        note: `Walk i = ${i} (< ${index - 1}): advance prev = prev->next.`,
        line: 'ins-walk-loop',
      }),
    )

    if (prevIdx + 1 >= nodes.length) {
      steps.push(
        createStep({
          nodes,
          headId,
          statusTag: { tone: 'rose', text: 'Out of bounds' },
          note: `prev became nullptr before index ${index - 1}. Returning false.`,
          line: 'ins-null-check',
          resultValue: false,
        }),
      )
      return steps
    }

    prevIdx += 1
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[prevIdx].id]: 'prev' },
        highlights: { [nodes[prevIdx].id]: 'active' },
        note: `prev now points to node ${nodes[prevIdx].value} (index ${prevIdx}).`,
        line: 'ins-walk-step',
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
      note:
        index === 1
          ? 'Loop i < 0 is false immediately; prev stays at head.'
          : `Loop condition i < ${index - 1} is false, so walk ends at prev (${prevNode.value}).`,
      line: 'ins-walk-loop',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [prevNode.id]: 'prev' },
      highlights: { [prevNode.id]: 'compare' },
      note: `Check prev != nullptr: prev (${prevNode.value}) found at index ${prevIdx}.`,
      line: 'ins-null-check',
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
      note: `Allocate Node{${value}, prev->next} and set prev->next to the new node.`,
      line: 'ins-splice',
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
      note: `Start deleteAt(head, index = ${index}).`,
      line: 'del-sig',
    }),
  )

  if (nodes.length === 0 || !Number.isInteger(index) || index < 0) {
    steps.push(
      createStep({
        nodes,
        headId,
        statusTag: {
          tone: 'rose',
          text: nodes.length === 0 ? 'List is empty' : 'Invalid index',
        },
        note:
          nodes.length === 0
            ? 'Cannot delete: list is empty (head == nullptr). Returning false.'
            : `Index ${index} < 0 is invalid. Returning false.`,
        line: 'del-guard',
        resultValue: false,
      }),
    )
    return steps
  }

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [nodes[0].id]: 'target' },
      highlights: { [nodes[0].id]: 'active' },
      note: `Initialize target = head (${nodes[0].value}).`,
      line: 'del-target-init',
    }),
  )

  if (index === 0) {
    const removedVal = nodes[0].value
    const nextHeadId = nodes[1]?.id ?? null
    const afterBypass = cloneNodes(nodes)

    steps.push(
      createStep({
        nodes: afterBypass,
        headId: nextHeadId,
        pointers: nextHeadId
          ? { [nodes[0].id]: 'target', [nextHeadId]: 'new head' }
          : { [nodes[0].id]: 'target' },
        highlights: { [nodes[0].id]: 'shift' },
        statusTag: { tone: 'rose', text: `Unlinking ${removedVal}` },
        note: `index == 0: advance head = head->next (${nextHeadId ? nodes[1].value : 'nullptr'}).`,
        line: 'del-head-advance',
      }),
    )

    const remaining = cloneNodes(nodes.slice(1))
    steps.push(
      createStep({
        nodes: remaining,
        headId: nextHeadId,
        highlights: remaining[0] ? { [remaining[0].id]: 'done' } : {},
        statusTag: { tone: 'emerald', text: `Deleted ${removedVal}` },
        note: `delete target (${removedVal}).`,
        line: 'del-free',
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
      note: `index != 0: initialize prev = head (${nodes[0].value}).`,
      line: 'del-prev-init',
    }),
  )

  for (let i = 0; i < index - 1; i += 1) {
    if (prevIdx + 1 >= nodes.length) {
      break
    }
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[prevIdx].id]: 'prev' },
        highlights: { [nodes[prevIdx].id]: 'compare' },
        note: `Walk i = ${i} (< ${index - 1}): advance prev = prev->next.`,
        line: 'del-walk-loop',
      }),
    )
    prevIdx += 1
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [nodes[prevIdx].id]: 'prev' },
        highlights: { [nodes[prevIdx].id]: 'active' },
        note: `prev points to ${nodes[prevIdx].value} (index ${prevIdx}).`,
        line: 'del-walk-step',
      }),
    )
  }

  const prevNode = nodes[prevIdx]
  const targetIdx = prevIdx + 1
  if (targetIdx >= nodes.length) {
    steps.push(
      createStep({
        nodes,
        headId,
        pointers: { [prevNode.id]: 'prev' },
        highlights: { [prevNode.id]: 'compare' },
        statusTag: { tone: 'rose', text: 'Out of bounds' },
        note: `target = prev->next is nullptr (index ${index} >= length ${nodes.length}). Returning false.`,
        line: 'del-target-check',
        resultValue: false,
      }),
    )
    return steps
  }

  const targetNode = nodes[targetIdx]
  steps.push(
    createStep({
      nodes,
      headId,
      pointers: { [prevNode.id]: 'prev', [targetNode.id]: 'target' },
      highlights: { [prevNode.id]: 'active', [targetNode.id]: 'shift' },
      note: `Set target = prev->next (${targetNode.value} at index ${targetIdx}).`,
      line: 'del-set-target',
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
      note: `Relink prev->next = target->next (${targetNode.nextId ? nodes[targetIdx + 1].value : 'nullptr'}), bypassing ${targetNode.value}.`,
      line: 'del-relink',
    }),
  )

  const finalNodes = cloneNodes(bypassed.filter((n) => n.id !== targetNode.id))
  steps.push(
    createStep({
      nodes: finalNodes,
      headId,
      highlights: { [prevNode.id]: 'done' },
      statusTag: { tone: 'emerald', text: `Deleted ${targetNode.value}` },
      note: `delete target (${targetNode.value}).`,
      line: 'del-free',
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
      note: `Start reverse(head) on ${nodes.length} node(s).`,
      line: 'rev-sig',
    }),
  )

  let prevIdx = -1
  let curIdx = nodes.length > 0 ? 0 : -1

  steps.push(
    createStep({
      nodes,
      headId,
      note: 'Initialize prev = nullptr.',
      line: 'rev-init',
    }),
  )

  steps.push(
    createStep({
      nodes,
      headId,
      pointers: curIdx >= 0 ? { [nodes[curIdx].id]: 'cur' } : {},
      note:
        curIdx >= 0
          ? `Initialize cur = head (${nodes[0].value}).`
          : 'Initialize cur = nullptr (empty list).',
      line: 'rev-init-cur',
    }),
  )

  const working = cloneNodes(nodes)

  while (curIdx >= 0 && curIdx < working.length) {
    const curNode = working[curIdx]
    const nextIdx = curIdx + 1 < working.length ? curIdx + 1 : -1

    const loopPtrs = {}
    if (prevIdx >= 0) loopPtrs[working[prevIdx].id] = 'prev'
    loopPtrs[curNode.id] = 'cur'

    steps.push(
      createStep({
        nodes: working,
        headId,
        pointers: loopPtrs,
        highlights: { [curNode.id]: 'compare' },
        note: `while (cur != nullptr): cur is ${curNode.value}.`,
        line: 'rev-loop',
      }),
    )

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
            ? `Save next = cur->next (${working[nextIdx].value}) before breaking the link.`
            : 'Save next = cur->next (nullptr).',
        line: 'rev-save-next',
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
            ? `Flip link: cur->next = prev (${curNode.value} now points back to ${working[prevIdx].value}).`
            : `Flip link: cur->next = prev (${curNode.value} now points to nullptr).`,
        line: 'rev-flip',
      }),
    )

    prevIdx = curIdx
    const prevVal = working[prevIdx].value
    steps.push(
      createStep({
        nodes: working,
        headId,
        pointers: { [working[prevIdx].id]: 'prev', ...(nextIdx >= 0 ? { [working[nextIdx].id]: 'next' } : {}) },
        highlights: { [working[prevIdx].id]: 'done' },
        note: `Advance prev = cur (${prevVal}).`,
        line: 'rev-advance',
      }),
    )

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
            ? `Advance cur = next (${working[curIdx].value}).`
            : 'Advance cur = next (nullptr).',
        line: 'rev-advance-cur',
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
      pointers: prevIdx >= 0 ? { [working[prevIdx].id]: 'prev' } : {},
      highlights: allDone,
      note: 'while (cur != nullptr) is false (cur == nullptr), so reversal loop ends.',
      line: 'rev-loop',
    }),
  )

  steps.push(
    createStep({
      nodes: working,
      headId,
      pointers: headId ? { [headId]: 'new head' } : {},
      highlights: allDone,
      statusTag: { tone: 'emerald', text: 'Reversed' },
      note:
        headId
          ? `Return prev as new head (${working[prevIdx].value}).`
          : 'Empty list remains nullptr.',
      line: 'rev-return',
    }),
  )

  return steps
}

export function doublyDemoBuildAndWalkSteps(inputValues) {
  const values = [...inputValues]
  const steps = []
  const built = []
  let headId = null
  let tailId = null

  for (let i = 0; i < values.length; i += 1) {
    const val = values[i]
    const newNode = {
      id: `d-${i}`,
      value: val,
      prevId: tailId,
      nextId: null,
    }

    if (built.length > 0) {
      built[built.length - 1].nextId = newNode.id
    } else {
      headId = newNode.id
    }
    built.push(newNode)
    tailId = newNode.id

    steps.push(
      createStep({
        nodes: built,
        headId,
        tailId,
        doubly: true,
        pointers: {
          [headId]: headId === tailId ? 'head · tail' : 'head',
          ...(headId !== tailId ? { [tailId]: 'tail' } : {}),
        },
        highlights: { [newNode.id]: 'active' },
        statusTag: { tone: 'cobalt', text: `append(${val})` },
        note:
          i === 0
            ? `append(${val}): create first DNode; head and tail both point to ${val}.`
            : `append(${val}): link prev = old tail (${built[i - 1].value}), old tail->next = ${val}, update tail.`,
        line: i === 0 ? 'd-append-else' : 'd-append-link',
      }),
    )
  }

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

  return [...steps, ...forwardSteps, ...backwardSteps]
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
