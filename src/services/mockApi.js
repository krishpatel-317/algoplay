import { CATEGORIES } from '../data/catalog.js'

/**
 * Placeholder quiz summary until the quiz data bank prompt replaces it.
 */
export function getQuizStats() {
  const topicCount = CATEGORIES.reduce(
    (sum, category) =>
      sum +
      category.groups.reduce(
        (groupSum, group) =>
          groupSum +
          group.items.filter((item) => item.status === 'available').length,
        0,
      ),
    0,
  )
  return {
    questionCount: 48,
    topicCount,
  }
}
