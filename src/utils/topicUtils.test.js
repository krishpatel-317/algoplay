import { describe, expect, it } from 'vitest'
import { TOPICS } from '../data/topics.js'
import {
  filterTopics,
  getNeighbors,
  getTopic,
  getTopicsByCategory,
} from './topicUtils.js'

describe('filterTopics', () => {
  it('returns all topics when query is empty and category is all', () => {
    expect(filterTopics(TOPICS, { query: '', category: 'all' })).toHaveLength(
      TOPICS.length,
    )
  })

  it('filters by category id', () => {
    const sorting = filterTopics(TOPICS, { category: 'sorting' })
    expect(sorting.length).toBe(6)
    expect(sorting.every((topic) => topic.category === 'sorting')).toBe(true)
  })

  it('filters by case-insensitive trimmed query across title and description', () => {
    const matches = filterTopics(TOPICS, { query: '  BINARY  ' })
    const ids = matches.map((t) => t.id)
    expect(ids).toContain('binary-tree')
    expect(ids).toContain('bst')
    expect(ids).toContain('binary-search')
    expect(ids).toContain('heap')
  })

  it('combines query and category filters', () => {
    const matches = filterTopics(TOPICS, {
      query: 'binary',
      category: 'searching',
    })
    expect(matches.map((t) => t.id)).toEqual(['binary-search'])
  })

  it('returns an empty array when nothing matches', () => {
    expect(
      filterTopics(TOPICS, { query: 'quantum-bogo-sort', category: 'all' }),
    ).toEqual([])
  })
})

describe('getTopicsByCategory', () => {
  it('returns topics belonging to the requested category in order', () => {
    const graphs = getTopicsByCategory('graphs')
    expect(graphs.map((t) => t.id)).toEqual([
      'graph-bfs-dfs',
      'dijkstra',
      'topological-sort',
    ])
  })

  it('returns an empty array for an unknown category', () => {
    expect(getTopicsByCategory('unknown')).toEqual([])
  })
})

describe('getTopic', () => {
  it('finds a topic by id', () => {
    const stack = getTopic('stack')
    expect(stack).not.toBeNull()
    expect(stack.title).toBe('Stack')
    expect(stack.category).toBe('linear')
  })

  it('returns null for an unknown topic id', () => {
    expect(getTopic('does-not-exist')).toBeNull()
  })
})

describe('getNeighbors', () => {
  it('returns null prev for the first topic in a category', () => {
    const { prev, next } = getNeighbors('array')
    expect(prev).toBeNull()
    expect(next?.id).toBe('singly-linked-list')
  })

  it('returns both prev and next for a middle topic in a category', () => {
    const { prev, next } = getNeighbors('stack')
    expect(prev?.id).toBe('doubly-linked-list')
    expect(next?.id).toBe('queue')
  })

  it('returns null next for the last topic in a category', () => {
    const { prev, next } = getNeighbors('jump-search')
    expect(prev?.id).toBe('binary-search')
    expect(next).toBeNull()
  })

  it('returns null for both neighbors in a single-topic category', () => {
    expect(getNeighbors('hash-table')).toEqual({ prev: null, next: null })
  })

  it('returns null for both neighbors when the topic id does not exist', () => {
    expect(getNeighbors('missing')).toEqual({ prev: null, next: null })
  })
})
