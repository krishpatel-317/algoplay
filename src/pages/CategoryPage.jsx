import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { CATEGORIES } from '../data/catalog.js'
import {
  countAvailable,
  getCategory,
  getItemPath,
} from '../utils/catalogUtils.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { TopicPill } from '../components/TopicPill.jsx'
import { GlassCard, IconTile } from '../components/ui'
import { NotFoundPage } from './NotFoundPage.jsx'

export function CategoryPage() {
  const { category: categoryId } = useParams()
  const category = getCategory(categoryId)
  useDocumentTitle(category ? category.title : 'Category Not Found')

  if (!category) {
    return <NotFoundPage />
  }

  const totalCount = category.groups.reduce(
    (sum, group) => sum + group.items.length,
    0,
  )
  const availableCount = countAvailable(category)
  const sectionIndex = CATEGORIES.findIndex((item) => item.id === category.id)
  const sectionNumber = String(sectionIndex + 1).padStart(2, '0')
  const Icon = category.icon

  return (
    <PageContainer
      as="main"
      id="main-content"
      className="flex-1 pt-12 md:pt-14 pb-[var(--section-gap)] section-stack scroll-mt-24"
    >
      <GlassCard
        as="header"
        className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md"
      >
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-code text-code-sm text-muted"
        >
          <Link to="/" className="glass-interactive rounded px-1.5 py-0.5 -mx-1.5 inline-flex items-center text-muted">
            <span>Home</span>
          </Link>
          <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
          <span aria-current="page" className="text-ink">
            {category.title}
          </span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex items-start gap-gutter-md">
            <IconTile tone={category.tone} className="mt-1">
              <Icon />
            </IconTile>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-code text-code-sm text-cobalt-text tabular-nums">
                  {sectionNumber}
                </span>
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink text-balance">
                  {category.title}
                </h1>
              </div>
              <p className="font-body text-body-lg text-muted max-w-[56ch]">
                {category.description}
              </p>
            </div>
          </div>

          <div className="sm:text-right font-code text-code-sm tabular-nums shrink-0 border-t sm:border-t-0 sm:border-l border-ink/12 pt-gutter-sm sm:pt-0 sm:pl-gutter-lg">
            <div className="text-ink font-medium">
              {totalCount} {totalCount === 1 ? 'topic' : 'topics'}
            </div>
            <div className="text-muted">{availableCount} available</div>
          </div>
        </div>
      </GlassCard>

      <div className="flex flex-col gap-gutter-xl">
        {category.groups.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`group-${group.id}`}
            className="notebook-rule pt-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id={`group-${group.id}`}
                className="font-headline text-headline-md text-ink"
              >
                {group.title}
              </h2>
              <span className="font-code text-code-sm text-muted tabular-nums">
                {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <TopicPill
                  key={item.id}
                  item={item}
                  to={getItemPath(category.id, group.id, item.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageContainer>
  )
}
