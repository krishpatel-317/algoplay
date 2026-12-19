import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Trophy } from 'lucide-react'
import { getQuizStats } from '../services/mockApi.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageHeader } from '../components/PageHeader.jsx'
import { GlassCard, IconTile } from '../components/ui'

export function QuizPage() {
  useDocumentTitle('Quiz Arena')
  const quizStats = useMemo(() => getQuizStats(), [])

  return (
    <main
      id="main-content"
      className="flex-1 max-w-6xl w-full mx-auto px-page-margin pt-gutter-xl pb-section flex flex-col gap-gutter-xl"
    >
      <PageHeader
        number="03"
        title="Quiz Arena"
        description="Timed drills covering Big-O complexity, pointer invariants, and step-by-step output prediction."
      />

      <GlassCard className="p-gutter-lg sm:p-gutter-xl flex flex-col items-start gap-gutter-md max-w-3xl">
        <IconTile tone="amber">
          <Trophy />
        </IconTile>

        <div className="flex flex-col gap-1.5">
          <h2 className="font-headline text-headline-md text-ink">
            Interactive quiz runner coming next
          </h2>
          <p className="font-body text-body-md text-muted max-w-[58ch]">
            This arena will let you pick a topic category, work through multiple-choice
            and trace questions, review instant explanations, and track accuracy across{' '}
            <span className="font-code text-code-sm text-ink tabular-nums">
              {quizStats.questionCount}
            </span>{' '}
            planned questions spanning{' '}
            <span className="font-code text-code-sm text-ink tabular-nums">
              {quizStats.topicCount}
            </span>{' '}
            active topics.
          </p>
        </div>

        <Link
          to="/"
          className="ui-lift inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm rounded bg-white text-ink border border-control-border font-label text-label-md"
        >
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Topics</span>
        </Link>
      </GlassCard>
    </main>
  )
}
