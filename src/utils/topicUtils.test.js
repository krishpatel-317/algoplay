import { describe, expect, it } from 'vitest'
import {
  filterTopics,
  getNeighbors,
  getTopic,
  getTopicsByCategory,
  TOPICS,
} from './topicUtils.js'

describe('topicUtils (Step 1 shim against catalog.js)', () => {
  it('flattens catalog topics', () => {
    expect(TOPICS.length).toBe(71)
  })

  it('filters by category id', () => {
    expect(filterTopics(TOPICS, { category: 'stack' })).toHaveLength(8)
  })

  it('gets topics by category', () => {
    expect(getTopicsByCategory('graph')).toHaveLength(8)
  })

  it('gets a topic by id', () => {
    expect(getTopic('push-pop')?.category).toBe('stack')
  })

  it('gets neighbors in a category', () => {
    const { prev, next } = getNeighbors('binary-search')
    expect(prev?.id).toBe('linear-search')
    expect(next?.id).toBe('bubble-sort')
  })
})
