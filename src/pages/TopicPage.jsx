import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Clock, Wrench } from 'lucide-react'
import {
  getCategory,
  getGroup,
  getItem,
  getItemPath,
  getNeighbors,
} from '../utils/catalogUtils.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { TopicPill } from '../components/TopicPill.jsx'
import { GlassCard, IconTile, Tag } from '../components/ui'
import { ArrayWorkspace } from '../components/array/ArrayWorkspace.jsx'
import { LinkedListWorkspace } from '../components/linked-list/LinkedListWorkspace.jsx'
import { QueueWorkspace } from '../components/queue/QueueWorkspace.jsx'
import { StackWorkspace } from '../components/stack/StackWorkspace.jsx'
import { NotFoundPage } from './NotFoundPage.jsx'

const ARRAY_WORKSPACE_ENGINES = new Set(['array', 'search', 'sort'])
const QUEUE_WORKSPACE_ENGINES = new Set(['queue', 'circularQueue'])

export function TopicPage() {
  const { category: categoryId, group: groupId, item: itemId } = useParams()
  const category = getCategory(categoryId)
  const group = getGroup(categoryId, groupId)
  const item = getItem(categoryId, groupId, itemId)

  useDocumentTitle(item ? `${item.title} Visualizer` : 'Topic Not Found')

  if (!category || !group || !item) {
    return <NotFoundPage />
  }

  const { prev, next } = getNeighbors(category.id, group.id, item.id)
  const moreInGroup = group.items.filter((entry) => entry.id !== item.id)
  const Icon = category.icon
  const isSoon = item.status !== 'available'
  const isUnderConstruction = !isSoon && !item.built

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
            <Link to="/" className="glass-interactive rounded px-1.5 py-0.5 -mx-1.5 inline-flex items-center text-muted">
              <span>Home</span>
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <Link
              to={`/topics/${category.id}`}
              className="glass-interactive rounded px-1.5 py-0.5 -mx-1.5 inline-flex items-center text-muted"
            >
              <span>{category.title}</span>
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <Link
              to={`/topics/${category.id}`}
              className="glass-interactive rounded px-1.5 py-0.5 -mx-1.5 inline-flex items-center text-muted"
            >
              <span>{group.title}</span>
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <span aria-current="page" className="text-ink">
              {item.title}
            </span>
          </nav>

          <div className="flex items-start gap-gutter-md">
            <IconTile tone={isSoon ? 'ink' : category.tone} className="mt-1">
              <Icon />
            </IconTile>
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink text-balance">
                  {item.title}
                </h1>
                {isSoon ? (
                  <Tag tone="amber" size="md">
                    Coming soon
                  </Tag>
                ) : null}
              </div>
              <p className="font-body text-body-lg text-muted max-w-[58ch]">
                {item.description}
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
              {item.time ?? '—'}
            </span>
          </div>
          <div className="flex flex-col gap-1 border-l border-ink/12 pl-gutter-md">
            <span className="text-code-sm text-muted">Space complexity</span>
            <span className="text-code-md font-medium text-ink">
              {item.space ?? '—'}
            </span>
          </div>
        </GlassCard>
      </section>

      {/* Large glass stage panel with graph-paper interior */}
      <GlassCard className="p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2 font-code text-code-sm text-muted">
          <span className="text-ink">visualization stage</span>
          <span className="tabular-nums truncate">
            {category.title.toLowerCase()} / {group.title.toLowerCase()} / {item.id}
          </span>
        </div>

        {ARRAY_WORKSPACE_ENGINES.has(item.engine) && item.built ? (
          <ArrayWorkspace key={item.id} />
        ) : item.engine === 'stack' && item.built ? (
          <StackWorkspace key={item.id} />
        ) : QUEUE_WORKSPACE_ENGINES.has(item.engine) && item.built ? (
          <QueueWorkspace key={item.id} />
        ) : item.engine === 'linkedList' && item.built ? (
          <LinkedListWorkspace key={item.id} />
        ) : (
          <div className="stage-grid-paper min-h-[300px] sm:min-h-[360px] px-gutter-lg py-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md">
            <IconTile tone={isSoon ? 'amber' : 'cobalt'}>
              {isSoon ? <Clock /> : <Wrench />}
            </IconTile>

            <div className="flex flex-col gap-1.5 max-w-[46ch]">
              <h2 className="font-headline text-headline-md text-ink">
                {isSoon
                  ? `${item.title} is coming soon`
                  : isUnderConstruction
                    ? `The ${item.title} visualizer is under construction`
                    : `${item.title} visualizer ready`}
              </h2>
              <p className="font-body text-body-md text-muted">
                {isSoon
                  ? `This topic is queued after the core ${category.title.toLowerCase()} visualizers land. Head back to explore available topics in ${category.title}.`
                  : isUnderConstruction
                    ? 'Step-by-step animation frames, Java/Python/C++ trace lines, and the playback dock will mount right on this grid canvas.'
                    : `Engine ${item.engine} (${item.preset}) is ready to mount.`}
              </p>
            </div>

            <Link
              to={`/topics/${category.id}`}
              className="glass-interactive inline-flex items-center gap-gutter-sm min-h-[40px] px-gutter-md py-gutter-sm rounded bg-white text-ink border border-control-border font-label text-label-md"
            >
              <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Back to {category.title}</span>
            </Link>
          </div>
        )}
      </GlassCard>

      {/* Previous / Next available items within this group */}
      {prev || next ? (
        <nav
          aria-label={`Adjacent topics in ${group.title}`}
          className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
        >
          {prev ? (
            <Link
              to={prev.path}
              className="glass-interactive rounded-md border border-ink/15 bg-white/60 p-gutter-md flex items-center gap-gutter-md"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-muted shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="font-code text-code-sm text-muted">Previous</span>
                <span className="font-headline text-headline-sm text-ink truncate">
                  {prev.title}
                </span>
              </div>
            </Link>
          ) : (
            <div className="hidden sm:block" aria-hidden="true" />
          )}

          {next ? (
            <Link
              to={next.path}
              className="glass-interactive rounded-md border border-ink/15 bg-white/60 p-gutter-md flex items-center justify-end gap-gutter-md text-right"
            >
              <div className="flex flex-col min-w-0">
                <span className="font-code text-code-sm text-muted">Next</span>
                <span className="font-headline text-headline-sm text-ink truncate">
                  {next.title}
                </span>
              </div>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="text-muted shrink-0"
              />
            </Link>
          ) : null}
        </nav>
      ) : null}

      {/* More in this group */}
      {moreInGroup.length > 0 ? (
        <section className="notebook-rule pt-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="font-headline text-headline-md text-ink">
              More in this group
            </h2>
            <Link
              to={`/topics/${category.id}`}
              className="glass-interactive rounded-full px-2.5 py-1.5 inline-flex items-center gap-1 font-label text-label-md text-ink"
            >
              <span>All {category.title}</span>
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" className="text-muted" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {moreInGroup.map((entry) => (
              <TopicPill
                key={entry.id}
                item={entry}
                to={getItemPath(category.id, group.id, entry.id)}
              />
            ))}
          </div>
        </section>
      ) : null}
    </PageContainer>
  )
}
