import { flattenItems } from '../utils/catalogUtils.js'

/**
 * Placeholder quiz summary until the quiz data bank prompt replaces it.
 */
export function getQuizStats() {
  const topicCount = flattenItems().filter((item) => item.status === 'available').length
  return {
    questionCount: 48,
    topicCount,
  }
}
