import { CATEGORIES } from '../data/catalog.js'

const FLAT_TOPICS = CATEGORIES.flatMap((category) =>
  category.groups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      category: category.id,
      group: group.id,
      icon: category.icon,
      timeLabel: item.time ?? '—',
      spaceLabel: item.space ?? '—',
    })),
  ),
)

export { FLAT_TOPICS as TOPICS }

export function filterTopics(
  topics = FLAT_TOPICS,
  { query = '', category = 'all' } = {},
) {
  const normalizedQuery = query.trim().toLowerCase()
  const normalizedCategory = category || 'all'

  return topics.filter((topic) => {
    const matchesCategory =
      normalizedCategory === 'all' || topic.category === normalizedCategory
    if (!matchesCategory) return false
    if (!normalizedQuery) return true

    return (
      topic.title.toLowerCase().includes(normalizedQuery) ||
      topic.description.toLowerCase().includes(normalizedQuery) ||
      topic.category.toLowerCase().includes(normalizedQuery) ||
      topic.timeLabel.toLowerCase().includes(normalizedQuery)
    )
  })
}

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id) ?? null
}

export function getTopicsByCategory(categoryId) {
  return FLAT_TOPICS.filter((topic) => topic.category === categoryId)
}

export function getTopic(id) {
  return FLAT_TOPICS.find((topic) => topic.id === id) ?? null
}

export function getNeighbors(id) {
  const topic = getTopic(id)
  if (!topic) return { prev: null, next: null }

  const siblings = getTopicsByCategory(topic.category)
  const index = siblings.findIndex((item) => item.id === id)

  return {
    prev: index > 0 ? siblings[index - 1] : null,
    next: index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null,
  }
}
