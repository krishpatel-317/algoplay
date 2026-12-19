import { TOPICS } from '../data/topics.js'

/**
 * Placeholder quiz summary until the quiz data bank prompt replaces it.
 */
export function getQuizStats() {
  const topicCount = TOPICS.filter((topic) => topic.status === 'available').length
  return {
    questionCount: 48,
    topicCount,
  }
}
