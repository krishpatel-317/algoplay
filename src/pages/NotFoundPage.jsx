import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export function NotFoundPage() {
  useDocumentTitle('Page Not Found')
  return (
    <main id="main-content" className="max-w-6xl w-full mx-auto px-page-margin py-section">
      <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink">
        404
      </h1>
    </main>
  )
}
