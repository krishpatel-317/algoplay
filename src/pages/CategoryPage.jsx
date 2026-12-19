import { useParams } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export function CategoryPage() {
  const { category } = useParams()
  useDocumentTitle(category ? `${category} Topics` : 'Category')
  return (
    <main id="main-content" className="max-w-6xl w-full mx-auto px-page-margin py-section">
      <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink">
        {category}
      </h1>
    </main>
  )
}
