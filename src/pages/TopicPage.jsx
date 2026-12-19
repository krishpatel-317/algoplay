import { useParams } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export function TopicPage() {
  const { topic } = useParams()
  useDocumentTitle(topic ? `${topic} Visualizer` : 'Visualizer')
  return (
    <main id="main-content" className="max-w-6xl w-full mx-auto px-page-margin py-section">
      <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink">
        {topic}
      </h1>
    </main>
  )
}
