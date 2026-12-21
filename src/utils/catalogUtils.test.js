import { describe, expect, it } from 'vitest'
import { CATEGORIES } from '../data/catalog.js'
import {
  countAvailable,
  flattenItems,
  getCategory,
  getGroup,
  getItem,
  getNeighbors,
  resolveLegacyTopic,
  searchItems,
} from './catalogUtils.js'

describe('getCategory', () => {
  it('returns the matching category by id', () => {
    const stack = getCategory('stack')
    expect(stack).not.toBeNull()
    expect(stack.title).toBe('Stack')
  })

  it('returns null for an unknown category id', () => {
    expect(getCategory('missing')).toBeNull()
  })
})

describe('getGroup', () => {
  it('returns the matching group inside a category', () => {
    const sorting = getGroup('array', 'sorting')
    expect(sorting).not.toBeNull()
    expect(sorting.title).toBe('Sorting')
    expect(sorting.items).toHaveLength(5)
  })

  it('returns null for an unknown category or group', () => {
    expect(getGroup('missing', 'sorting')).toBeNull()
    expect(getGroup('array', 'missing')).toBeNull()
  })
})

describe('getItem', () => {
  it('returns the matching item for a valid path', () => {
    const item = getItem('tree', 'traversal', 'level-order')
    expect(item).not.toBeNull()
    expect(item.title).toBe('Level-order')
    expect(item.time).toBe('O(n)')
    expect(item.space).toBe('O(w)')
  })

  it('returns null for an invalid category, group, or item id', () => {
    expect(getItem('nope', 'traversal', 'level-order')).toBeNull()
    expect(getItem('tree', 'nope', 'level-order')).toBeNull()
    expect(getItem('tree', 'traversal', 'nope')).toBeNull()
  })
})

describe('flattenItems', () => {
  it('flattens every item across all 6 categories with its path metadata', () => {
    const flat = flattenItems()
    expect(flat).toHaveLength(71)
    expect(flat.filter((i) => i.status === 'available')).toHaveLength(40)
    expect(flat.filter((i) => i.status === 'soon')).toHaveLength(31)

    const pushPop = flat.find(
      (i) => i.categoryId === 'stack' && i.groupId === 'operations' && i.id === 'push-pop',
    )
    expect(pushPop?.path).toBe('/visualize/stack/operations/push-pop')
    expect(pushPop?.categoryTitle).toBe('Stack')
    expect(pushPop?.groupTitle).toBe('Operations')
  })
})

describe('searchItems', () => {
  it('returns an empty array for empty or whitespace queries', () => {
    expect(searchItems('')).toEqual([])
    expect(searchItems('   ')).toEqual([])
  })

  it('matches item titles case-insensitively and prioritizes direct matches', () => {
    const matches = searchItems('  binary search ')
    expect(matches[0]?.id).toBe('binary-search')
    expect(matches[0]?.path).toBe('/visualize/array/searching/binary-search')
  })

  it('matches group titles', () => {
    const matches = searchItems('polish notation')
    expect(matches.map((m) => m.id)).toEqual(['postfix', 'prefix'])
  })

  it('matches category titles', () => {
    const matches = searchItems('graph')
    expect(matches).toHaveLength(8)
    expect(matches.every((m) => m.categoryId === 'graph')).toBe(true)
  })

  it('returns an empty array when nothing matches', () => {
    expect(searchItems('quantum-bogo-sort')).toEqual([])
  })
})

describe('countAvailable', () => {
  it('counts available items when passed a category object or id', () => {
    const arrayCat = getCategory('array')
    expect(countAvailable(arrayCat)).toBe(11)
    expect(countAvailable('stack')).toBe(5)
    expect(countAvailable('queue')).toBe(7)
    expect(countAvailable('linked-list')).toBe(7)
    expect(countAvailable('tree')).toBe(8)
    expect(countAvailable('graph')).toBe(2)

    const total = CATEGORIES.reduce((sum, cat) => sum + countAvailable(cat), 0)
    expect(total).toBe(40)
  })

  it('returns 0 for null or unknown category', () => {
    expect(countAvailable(null)).toBe(0)
    expect(countAvailable('unknown')).toBe(0)
  })
})

describe('getNeighbors', () => {
  it('returns null prev for the first available item in a group', () => {
    const { prev, next } = getNeighbors('stack', 'operations', 'push-pop')
    expect(prev).toBeNull()
    expect(next?.id).toBe('peek')
    expect(next?.path).toBe('/visualize/stack/operations/peek')
  })

  it('skips soon items when finding adjacent available items in the same group', () => {
    // queue/types has: single-ended (A), double-ended (S), circular (A), priority (S)
    const { prev, next } = getNeighbors('queue', 'types', 'single-ended')
    expect(prev).toBeNull()
    expect(next?.id).toBe('circular')

    const circularNeighbors = getNeighbors('queue', 'types', 'circular')
    expect(circularNeighbors.prev?.id).toBe('single-ended')
    expect(circularNeighbors.next).toBeNull()
  })

  it('returns both neighbors in the middle of a group', () => {
    const { prev, next } = getNeighbors('tree', 'traversal', 'in-order')
    expect(prev?.id).toBe('pre-order')
    expect(next?.id).toBe('post-order')
  })

  it('returns null for both neighbors for a soon item or unknown item', () => {
    expect(getNeighbors('tree', 'traversal', 'morris')).toEqual({
      prev: null,
      next: null,
    })
    expect(getNeighbors('tree', 'traversal', 'missing')).toEqual({
      prev: null,
      next: null,
    })
  })
})

describe('resolveLegacyTopic', () => {
  it('maps category ids like stack to their first available item path', () => {
    expect(resolveLegacyTopic('stack')).toBe('/visualize/stack/operations/push-pop')
    expect(resolveLegacyTopic('queue')).toBe('/visualize/queue/operations/enqueue-dequeue')
    expect(resolveLegacyTopic('array')).toBe('/visualize/array/searching/linear-search')
    expect(resolveLegacyTopic('linked-list')).toBe('/visualize/linked-list/types/singly')
    expect(resolveLegacyTopic('tree')).toBe('/visualize/tree/binary-tree/structure-and-properties')
    expect(resolveLegacyTopic('graph')).toBe('/visualize/graph/traversal/bfs')
  })

  it('maps specific legacy topic ids to their new 3-level paths', () => {
    expect(resolveLegacyTopic('circular-queue')).toBe('/visualize/queue/types/circular')
    expect(resolveLegacyTopic('singly-linked-list')).toBe('/visualize/linked-list/types/singly')
    expect(resolveLegacyTopic('merge-sort')).toBe('/visualize/array/sorting/merge-sort')
    expect(resolveLegacyTopic('graph-bfs-dfs')).toBe('/visualize/graph/traversal/bfs')
  })

  it('returns null for unknown or empty ids', () => {
    expect(resolveLegacyTopic('does-not-exist')).toBeNull()
    expect(resolveLegacyTopic('')).toBeNull()
    expect(resolveLegacyTopic(null)).toBeNull()
  })
})
