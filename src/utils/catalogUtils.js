import { CATEGORIES } from '../data/catalog.js'

const LEGACY_TOPIC_MAP = {
  'singly-linked-list': '/visualize/linked-list/types/singly',
  'doubly-linked-list': '/visualize/linked-list/types/doubly',
  'circular-linked-list': '/visualize/linked-list/types/circular',
  'circular-queue': '/visualize/queue/types/circular',
  deque: '/visualize/queue/types/double-ended',
  'binary-tree': '/visualize/tree/binary-tree/structure-and-properties',
  bst: '/visualize/tree/bst/insertion',
  'avl-tree': '/visualize/tree/bst/balancing-avl',
  'red-black-tree': '/visualize/tree/advanced-trees/red-black-trees',
  heap: '/visualize/tree/applications/heap-sort',
  trie: '/visualize/tree/advanced-trees/trie',
  'graph-bfs-dfs': '/visualize/graph/traversal/bfs',
  dijkstra: '/visualize/graph/algorithms/dijkstra',
  'topological-sort': '/visualize/graph/algorithms/topological-sort',
  'bubble-sort': '/visualize/array/sorting/bubble-sort',
  'selection-sort': '/visualize/array/sorting/selection-sort',
  'insertion-sort': '/visualize/array/sorting/insertion-sort',
  'merge-sort': '/visualize/array/sorting/merge-sort',
  'quick-sort': '/visualize/array/sorting/quick-sort',
  'heap-sort': '/visualize/tree/applications/heap-sort',
  'linear-search': '/visualize/array/searching/linear-search',
  'binary-search': '/visualize/array/searching/binary-search',
  sorting: '/visualize/array/sorting/bubble-sort',
  searching: '/visualize/array/searching/linear-search',
  trees: 'category:tree',
  graphs: 'category:graph',
  linear: 'category:array',
}

export function getItemPath(categoryId, groupId, itemId) {
  return `/visualize/${categoryId}/${groupId}/${itemId}`
}

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id) ?? null
}

export function getGroup(categoryId, groupId) {
  const category = getCategory(categoryId)
  if (!category) return null
  return category.groups.find((group) => group.id === groupId) ?? null
}

export function getItem(categoryId, groupId, itemId) {
  const group = getGroup(categoryId, groupId)
  if (!group) return null
  return group.items.find((item) => item.id === itemId) ?? null
}

export function flattenItems() {
  return CATEGORIES.flatMap((category) =>
    category.groups.flatMap((group) =>
      group.items.map((item) => ({
        ...item,
        categoryId: category.id,
        categoryTitle: category.title,
        categoryTone: category.tone,
        categoryIcon: category.icon,
        groupId: group.id,
        groupTitle: group.title,
        path: getItemPath(category.id, group.id, item.id),
      })),
    ),
  )
}

export function searchItems(query = '') {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return []

  const results = []
  for (const item of flattenItems()) {
    const titleLower = item.title.toLowerCase()
    const groupLower = item.groupTitle.toLowerCase()
    const categoryLower = item.categoryTitle.toLowerCase()

    let score = 0
    if (titleLower === normalized) score = 5
    else if (titleLower.startsWith(normalized)) score = 4
    else if (titleLower.includes(normalized)) score = 3
    else if (groupLower.includes(normalized)) score = 2
    else if (categoryLower.includes(normalized)) score = 1

    if (score > 0) {
      results.push({ item, score })
    }
  }

  return results
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score
      if (a.item.status !== b.item.status) {
        return a.item.status === 'available' ? -1 : 1
      }
      return 0
    })
    .map((entry) => entry.item)
}

export function countAvailable(category) {
  const resolved = typeof category === 'string' ? getCategory(category) : category
  if (!resolved) return 0
  return resolved.groups.reduce(
    (sum, group) =>
      sum + group.items.filter((item) => item.status === 'available').length,
    0,
  )
}

export function getNeighbors(categoryId, groupId, itemId) {
  const group = getGroup(categoryId, groupId)
  if (!group) return { prev: null, next: null }

  const available = group.items.filter((entry) => entry.status === 'available')
  const index = available.findIndex((entry) => entry.id === itemId)
  if (index === -1) return { prev: null, next: null }

  const decorate = (entry) => ({
    ...entry,
    categoryId,
    groupId,
    path: getItemPath(categoryId, groupId, entry.id),
  })

  return {
    prev: index > 0 ? decorate(available[index - 1]) : null,
    next: index < available.length - 1 ? decorate(available[index + 1]) : null,
  }
}

function getFirstAvailablePath(categoryId) {
  const category = getCategory(categoryId)
  if (!category) return null
  for (const group of category.groups) {
    const first = group.items.find((item) => item.status === 'available')
    if (first) return getItemPath(category.id, group.id, first.id)
  }
  return null
}

export function resolveLegacyTopic(oldId) {
  if (!oldId || typeof oldId !== 'string') return null

  const directCategoryPath = getFirstAvailablePath(oldId)
  if (directCategoryPath) return directCategoryPath

  const mapped = LEGACY_TOPIC_MAP[oldId]
  if (!mapped) return null
  if (mapped.startsWith('category:')) {
    return getFirstAvailablePath(mapped.slice('category:'.length))
  }
  return mapped
}
