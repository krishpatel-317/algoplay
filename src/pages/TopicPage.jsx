import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Clock, Wrench } from 'lucide-react'
import {
  flattenItems,
  getCategory,
  getGroup,
  getItem,
  getNeighbors,
} from '../utils/catalogUtils.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { TopicCard } from '../components/TopicCard.jsx'
import { GlassCard, IconTile, Tag } from '../components/ui'
import { NotFoundPage } from './NotFoundPage.jsx'

export function TopicPage() {
  const { category: categoryId, group: groupId, item: itemId } = useParams()
  const category = getCategory(categoryId)
  const group = getGroup(categoryId, groupId)
  const rawItem = getItem(categoryId, groupId, itemId)
  const topic =
    rawItem && category && group
      ? {
          ...rawItem,
          category: category.id,
          group: group.id,
          icon: category.icon,
          timeLabel: rawItem.time ?? '—',
          spaceLabel: rawItem.space ?? '—',
        }
      : null
  useDocumentTitle(topic ? `${topic.title} Visualizer` : 'Topic Not Found')

  if (!topic || !category || !group) {
    return <NotFoundPage />
  }

  const { prev, next } = getNeighbors(category.id, group.id, topic.id)
  const moreInCategory = flattenItems()
    .filter((entry) => entry.categoryId === category.id && entry.id !== topic.id)
    .map((entry) => ({
      ...entry,
      category: entry.categoryId,
      group: entry.groupId,
      icon: entry.categoryIcon,
      timeLabel: entry.time ?? '—',
      spaceLabel: entry.space ?? '—',
    }))
  const Icon = topic.icon
  const isComingSoon = topic.status !== 'available'

  return (
    <PageContainer
      as="main"
      id="main-content"
      className="flex-1 pt-12 md:pt-14 pb-[var(--section-gap)] section-stack scroll-mt-24"
    >
      {/* Breadcrumb + header + complexity panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-code text-code-sm text-muted"
          >
            <Link to="/" className="hover:text-ink transition-colors duration-150">
              Home
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <Link
              to={`/topics/${category.id}`}
              className="hover:text-ink transition-colors duration-150"
            >
              {category.title}
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <span aria-current="page" className="text-ink">
              {topic.title}
            </span>
          </nav>

          <div className="flex items-start gap-gutter-md">
            <IconTile tone={isComingSoon ? 'ink' : category.tone} className="mt-1">
              <Icon />
            </IconTile>
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink text-balance">
                  {topic.title}
                </h1>
                {isComingSoon ? (
                  <Tag tone="amber" size="md">
                    Coming soon
                  </Tag>
                ) : null}
              </div>
              <p className="font-body text-body-lg text-muted max-w-[58ch]">
                {topic.description}
              </p>
            </div>
          </div>
        </div>

        <GlassCard
          as="aside"
          aria-label="Complexity reference"
          className="lg:col-span-4 p-gutter-md grid grid-cols-2 gap-gutter-md font-code tabular-nums"
        >
          <div className="flex flex-col gap-1">
            <span className="text-code-sm text-muted">Time complexity</span>
            <span className="text-code-md font-medium text-ink">
              {topic.timeLabel}
            </span>
          </div>
          <div className="flex flex-col gap-1 border-l border-ink/12 pl-gutter-md">
            <span className="text-code-sm text-muted">Space complexity</span>
            <span className="text-code-md font-medium text-ink">
              {topic.spaceLabel}
            </span>
          </div>
        </GlassCard>
      </section>

      {/* Large glass stage panel with graph-paper interior */}
      <GlassCard className="p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2 font-code text-code-sm text-muted">
          <span className="text-ink">visualization stage</span>
          <span className="tabular-nums">
            {category.title.toLowerCase()} / {topic.id}
          </span>
        </div>

        <div className="stage-grid-paper min-h-[300px] sm:min-h-[360px] px-gutter-lg py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md">
          <IconTile tone={isComingSoon ? 'amber' : 'cobalt'}>
            {isComingSoon ? <Clock /> : <Wrench />}
          </IconTile>

          <div className="flex flex-col gap-1.5 max-w-[46ch]">
            <h2 className="font-headline text-headline-md text-ink">
              {isComingSoon
                ? `${topic.title} is planned next`
                : `The ${topic.title} visualizer is being built`}
            </h2>
            <p className="font-body text-body-md text-muted">
              {isComingSoon
                ? `This topic is queued after the core ${category.title.toLowerCase()} visualizers land. Browse the available topics in this category in the meantime.`
                : 'Step-by-step animation frames, Java/Python/C++ trace lines, and the playback dock will mount right on this grid canvas.'}
            </p>
          </div>

          <Link
            to={`/topics/${category.id}`}
            className="ui-lift inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm rounded bg-white text-ink border border-control-border font-label text-label-md"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Back to {category.title}</span>
          </Link>
        </div>
      </GlassCard>

      {/* Previous / Next within category */}
      {prev || next ? (
        <nav
          aria-label="Adjacent topics in category"
          className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
        >
          {prev ? (
            <Link
              to={`/visualize/${prev.id}`}
              className="group ui-lift rounded-md border border-ink/15 bg-white/60 hover:bg-white/85 hover:border-control-border p-gutter-md flex items-center gap-gutter-md transition-colors duration-150"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-muted group-hover:text-cobalt-text shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-code text-code-sm text-muted">Previous</span>
                <span className="font-headline text-headline-sm text-ink group-hover:text-cobalt-text truncate">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" aria-hidden="true" />
          )}

          {next ? (
            <Link
              to={`/visualize/${next.id}`}
              className="group ui-lift rounded-md border border-ink/15 bg-white/60 hover:bg-white/85 hover:border-control-border p-gutter-md flex items-center justify-end gap-gutter-md text-right transition-colors duration-150"
            >
              <div className="flex flex-col min-w-0">
                <span className="font-code text-code-sm text-muted">Next</span>
                <span className="font-headline text-headline-sm text-ink group-hover:text-cobalt-text truncate">
                  {next.title}
                </span>
              </div>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-muted group-hover:text-cobalt-text shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          ) : null}
        </nav>
      ) : null}

      {/* More in this category */}
      {moreInCategory.length > 0 ? (
        <section className="notebook-rule pt-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="font-headline text-headline-md text-ink">
              More in {category.title}
            </h2>
            <Link
              to={`/topics/${category.id}`}
              className="inline-flex items-center gap-1 font-label text-label-md text-cobalt-text hover:underline"
            >
              <span>View all</span>
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {moreInCategory.slice(0, 3).map((item) => (
              <TopicCard key={item.id} topic={item} />
            ))}
          </div>
        </section>
      ) : null}
    </PageContainer>
  )
}
