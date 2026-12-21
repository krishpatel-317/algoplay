import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, LayoutGrid, Search } from 'lucide-react'
import { CATEGORIES } from '../data/catalog.js'
import { getQuizStats } from '../services/mockApi.js'
import { flattenItems } from '../utils/catalogUtils.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { LiveStackPreview } from '../components/LiveStackPreview.jsx'
import { TopicCard } from '../components/TopicCard.jsx'
import { Button, IconTile, SegmentedTabs, TextInput } from '../components/ui'

const SHORT_LABELS = {
  linear: 'Linear',
  trees: 'Trees',
  graphs: 'Graphs',
  sorting: 'Sorting',
  searching: 'Searching',
  hashing: 'Hashing',
}

const CATEGORY_TABS = [
  { value: 'all', label: 'All', icon: <LayoutGrid size={14} />, tone: 'ink' },
  ...CATEGORIES.map((category) => {
    const Icon = category.icon
    return {
      value: category.id,
      label: SHORT_LABELS[category.id] ?? category.title,
      icon: <Icon size={14} />,
      tone: category.tone,
    }
  }),
]

const TOPICS = flattenItems().map((item) => ({
  ...item,
  category: item.categoryId,
  group: item.groupId,
  icon: item.categoryIcon,
  timeLabel: item.time ?? '—',
  spaceLabel: item.space ?? '—',
}))

function filterTopics(topics, { query = '', category = 'all' } = {}) {
  const normalizedQuery = query.trim().toLowerCase()
  return topics.filter((topic) => {
    if (category !== 'all' && topic.category !== category) return false
    if (!normalizedQuery) return true
    return (
      topic.title.toLowerCase().includes(normalizedQuery) ||
      topic.description.toLowerCase().includes(normalizedQuery)
    )
  })
}

function getTopicsByCategory(categoryId) {
  return TOPICS.filter((topic) => topic.category === categoryId)
}

export function HomePage() {
  useDocumentTitle('Learn algorithms by seeing every step')

  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const quizStats = useMemo(() => getQuizStats(), [])

  const filteredTopics = useMemo(
    () => filterTopics(TOPICS, { query, category: selectedCategory }),
    [query, selectedCategory],
  )

  const hasFilters = query.trim().length > 0 || selectedCategory !== 'all'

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
            <TextInput
              id="home-topic-search"
              label="Search topics"
              hideLabel
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack, merge sort, BFS..."
              icon={<Search size={16} strokeWidth={1.75} />}
              className="w-full sm:w-72"
            />

            <Link
              to="/visualize/stack"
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

      {/* 01 — Browse by category (ruled grid directly on paper, no nested card sprawl) */}
      <section className="notebook-rule pt-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-baseline justify-between gap-x-gutter-md gap-y-1">
          <div className="flex items-baseline gap-2.5">
            <span className="font-code text-code-sm text-cobalt-text tabular-nums">
              01
            </span>
            <h2 className="font-headline text-headline-lg text-ink">
              Browse by category
            </h2>
          </div>
          <p className="font-body text-body-sm text-muted max-w-[44ch]">
            Jump into a focused shelf of structures and algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            const count = getTopicsByCategory(category.id).length
            return (
              <Link
                key={category.id}
                to={`/topics/${category.id}`}
                className="group ui-lift rounded-md border border-ink/15 bg-white/55 hover:bg-white/80 hover:border-control-border p-gutter-md flex items-start gap-gutter-md transition-colors duration-150"
              >
                <IconTile tone={category.tone}>
                  <Icon />
                </IconTile>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-headline text-headline-sm text-ink group-hover:text-cobalt-text transition-colors duration-150">
                      {category.title}
                    </h3>
                    <span className="font-code text-code-sm text-muted tabular-nums whitespace-nowrap shrink-0">
                      {count} {count === 1 ? 'topic' : 'topics'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-muted">
                    {category.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 02 — Explore topics (SegmentedTabs + hero search + TopicCard grid) */}
      <section
        id="explore-topics"
        className="notebook-rule pt-gutter-lg flex flex-col gap-gutter-lg scroll-mt-24"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-baseline justify-between gap-x-gutter-md gap-y-1">
            <div className="flex items-baseline gap-2.5">
              <span className="font-code text-code-sm text-cobalt-text tabular-nums">
                02
              </span>
              <h2 className="font-headline text-headline-lg text-ink">
                Explore topics
              </h2>
            </div>
            <p className="font-code text-code-sm text-muted tabular-nums">
              Showing {filteredTopics.length} of {TOPICS.length} topics
              {query.trim() ? ` matching “${query.trim()}”` : ''}
            </p>
          </div>

          <SegmentedTabs
            idPrefix="home-cat"
            label="Filter topics by category"
            size="sm"
            fullWidth
            value={selectedCategory}
            onChange={setSelectedCategory}
            options={CATEGORY_TABS}
          />
        </div>

        {filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-dashed border-ink/25 bg-white/45 px-gutter-lg py-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <h3 className="font-headline text-headline-sm text-ink">
              No matching topics
            </h3>
            <p className="font-body text-body-md text-muted max-w-[44ch]">
              Nothing matched your current search and category filter. Try a broader term
              or switch back to all categories.
            </p>
            {hasFilters ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setQuery('')
                  setSelectedCategory('all')
                }}
              >
                Reset filters
              </Button>
            ) : null}
          </div>
        )}
      </section>

      {/* 03 — Test yourself (editorial quiz strip using mockApi getQuizStats) */}
      <section className="notebook-rule pt-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
          <div className="flex items-baseline gap-2.5">
            <span className="font-code text-code-sm text-cobalt-text tabular-nums">
              03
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
