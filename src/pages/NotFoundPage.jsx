import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageHeader } from '../components/PageHeader.jsx'
import { GlassCard, IconTile } from '../components/ui'

export function NotFoundPage() {
  useDocumentTitle('Page Not Found')

  return (
    <main
      id="main-content"
      className="flex-1 max-w-6xl w-full mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl"
    >
      <PageHeader
        number="404"
        title="Page not found"
        description="That route or topic is not in the lab notebook yet."
      />

      <GlassCard className="p-gutter-lg sm:p-gutter-xl flex flex-col items-start gap-gutter-md max-w-3xl">
        <IconTile tone="rose">
          <Compass />
        </IconTile>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline text-headline-md text-ink">
            Return to a known topic shelf
          </h2>
          <p className="font-body text-body-md text-muted max-w-[54ch]">
            Check the address for typos, or head back to the Topics directory to pick an
            available data structure or algorithm.
          </p>
        </div>

        <Link
          to="/"
          className="ui-lift inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm rounded bg-cobalt text-white border border-cobalt font-label text-label-md"
        >
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Go to Topics</span>
        </Link>
      </GlassCard>
    </main>
  )
}
