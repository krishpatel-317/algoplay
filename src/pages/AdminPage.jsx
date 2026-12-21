import { Link } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { GlassCard, IconTile } from '../components/ui'

export function AdminPage() {
  useDocumentTitle('Admin Portal')

  return (
    <PageContainer
      as="main"
      id="main-content"
      className="flex-1 pt-12 md:pt-14 pb-[var(--section-gap)] section-stack scroll-mt-24"
    >
      <PageHeader
        number="04"
        title="Admin Portal"
        description="Curriculum curation for topics, quiz questions, complexity metadata, and visualizer status."
      />

      <GlassCard className="p-gutter-lg sm:p-gutter-xl flex flex-col items-start gap-gutter-md max-w-3xl">
        <IconTile tone="ink">
          <ShieldCheck />
        </IconTile>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline text-headline-md text-ink">
            Topic &amp; question management coming next
          </h2>
          <p className="font-body text-body-md text-muted max-w-[58ch]">
            Here you will manage topic availability flags, edit mock quiz question banks,
            verify Java/Python/C++ code snippet coverage, and preview learner stats before
            connecting a backend.
          </p>
        </div>

        <Link
          to="/"
          className="glass-interactive inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm rounded bg-white text-ink border border-control-border font-label text-label-md"
        >
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Topics</span>
        </Link>
      </GlassCard>
    </PageContainer>
  )
}
