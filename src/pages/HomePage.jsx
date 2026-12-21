import { useCallback, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../data/catalog.js'
import { getQuizStats } from '../services/mockApi.js'
import { countAvailable, getCategory } from '../utils/catalogUtils.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { CatalogSearch } from '../components/CatalogSearch.jsx'
import { CategoryPopover } from '../components/CategoryPopover.jsx'
import { LiveStackPreview } from '../components/LiveStackPreview.jsx'
import { GlassCard, IconTile } from '../components/ui'

export function HomePage() {
  useDocumentTitle('Learn algorithms by seeing every step')
  const quizStats = useMemo(() => getQuizStats(), [])
  const [popoverState, setPopoverState] = useState({ id: null, anchorEl: null })
  const cardRefs = useRef({})

  const openCategoryId = popoverState.id
  const openCategory = openCategoryId ? getCategory(openCategoryId) : null
  const openAnchorEl = popoverState.anchorEl

  const handleClosePopover = useCallback(
    ({ restoreFocus = false } = {}) => {
      setPopoverState((current) => {
        if (restoreFocus && current.id) {
          const targetId = current.id
          requestAnimationFrame(() => {
            cardRefs.current[targetId]?.focus({ preventScroll: true })
          })
        }
        return { id: null, anchorEl: null }
      })
    },
    [],
  )

  const handleToggleCategory = (categoryId, anchorEl) => {
    setPopoverState((current) =>
      current.id === categoryId
        ? { id: null, anchorEl: null }
        : { id: categoryId, anchorEl },
    )
  }

  return (
    <PageContainer
      as="main"
      id="main-content"
      className="flex-1 pt-12 md:pt-14 pb-[var(--section-gap)] section-stack scroll-mt-24"
    >
      {/* Hero — asymmetric editorial split directly on cream graph paper */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-2 lg:pt-6">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink text-balance max-w-[16ch]">
            Learn algorithms by seeing every step
          </h1>
          <p className="font-body text-body-lg text-muted max-w-[54ch] text-pretty">
            An interactive lab notebook for stepping through data structures, reading
            clean Java, Python, and C++ code alongside each move, and checking Big-O
            intuition without losing your place.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-sm pt-gutter-xs">
            <CatalogSearch className="w-full sm:w-80" />

            <Link
              to="/visualize/stack/operations/push-pop"
              className="ui-lift inline-flex items-center justify-center gap-gutter-sm min-h-[42px] px-gutter-lg py-gutter-sm rounded bg-cobalt text-white border border-cobalt font-label text-label-lg whitespace-nowrap"
            >
              <span>Open Visualizer</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <LiveStackPreview />
        </div>
      </section>

      {/* 01 — Pick a structure (6 category cards in existing topic card grid & style) */}
      <section
        id="pick-a-structure"
        className="notebook-rule pt-gutter-lg flex flex-col gap-gutter-lg scroll-mt-24"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-gutter-md gap-y-1">
          <div className="flex items-baseline gap-2.5">
            <span className="font-code text-code-sm text-cobalt-text tabular-nums">
              01
            </span>
            <h2 className="font-headline text-headline-lg text-ink">
              Pick a structure
            </h2>
          </div>
          <p className="font-body text-body-sm text-muted max-w-[44ch]">
            Choose a structure to browse its groups and launch a visualizer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            const availableCount = countAvailable(category)
            const isOpen = openCategoryId === category.id
            const headingId = `category-card-${category.id}`
            return (
              <article
                key={category.id}
                className="group relative h-full rounded-md"
              >
                <GlassCard
                  interactive
                  className={`h-full p-gutter-lg flex flex-col justify-between gap-gutter-md transition-transform duration-150 ${
                    isOpen
                      ? '-translate-y-0.5 outline-2 outline-cobalt outline-offset-2'
                      : 'group-hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm min-w-0">
                      <IconTile tone={category.tone} size="sm">
                        <Icon />
                      </IconTile>
                      <h3
                        id={headingId}
                        className={`font-headline text-headline-sm transition-colors duration-150 ${
                          isOpen
                            ? 'text-cobalt-text'
                            : 'text-ink group-hover:text-cobalt-text'
                        }`}
                      >
                        {category.title}
                      </h3>
                    </div>
                    <p className="font-body text-body-md text-muted">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-auto pt-gutter-sm border-t border-ink/12 flex items-center justify-between gap-2 min-h-[28px]">
                    <span className="font-code text-code-sm text-ink tabular-nums">
                      {availableCount} {availableCount === 1 ? 'topic' : 'topics'}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-label-md text-cobalt-text whitespace-nowrap">
                      <span>{isOpen ? 'Close' : 'Choose'}</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className={`transition-transform duration-150 ${
                          isOpen
                            ? 'translate-x-0.5'
                            : 'group-hover:translate-x-0.5'
                        }`}
                      />
                    </span>
                  </div>
                </GlassCard>

                <button
                  ref={(el) => {
                    if (el) cardRefs.current[category.id] = el
                  }}
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded={isOpen}
                  aria-labelledby={headingId}
                  onClick={(event) =>
                    handleToggleCategory(category.id, event.currentTarget)
                  }
                  className="absolute inset-0 rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
                >
                  <span className="sr-only">
                    {isOpen ? 'Close' : 'Open'} {category.title}
                  </span>
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <CategoryPopover
        category={openCategory}
        anchorEl={openAnchorEl}
        onClose={handleClosePopover}
      />

      {/* 02 — Test yourself (editorial quiz strip using mockApi getQuizStats) */}
      <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
          <div className="flex items-baseline gap-2.5">
            <span className="font-code text-code-sm text-cobalt-text tabular-nums">
              02
            </span>
            <h2 className="font-headline text-headline-lg text-ink">
              Test yourself
            </h2>
          </div>
          <p className="font-body text-body-lg text-muted max-w-[54ch]">
            Practice complexity bounds, edge cases, and pointer tracing in timed drills
            drawn from the same lab topics.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-gutter-md border-t lg:border-t-0 lg:border-l border-ink/15 pt-gutter-md lg:pt-0 lg:pl-gutter-lg">
          <dl className="flex items-center gap-gutter-lg font-code tabular-nums">
            <div className="flex flex-col">
              <dt className="text-code-sm text-muted">questions</dt>
              <dd className="font-headline text-headline-lg text-ink">
                {quizStats.questionCount}
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-code-sm text-muted">active topics</dt>
              <dd className="font-headline text-headline-lg text-ink">
                {quizStats.topicCount}
              </dd>
            </div>
          </dl>

          <Link
            to="/quiz"
            className="ui-lift inline-flex items-center justify-center gap-gutter-sm min-h-[42px] px-gutter-lg py-gutter-sm rounded bg-white text-ink border border-control-border font-label text-label-lg whitespace-nowrap"
          >
            <span>Open Quiz Arena</span>
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageContainer>
  )
}
