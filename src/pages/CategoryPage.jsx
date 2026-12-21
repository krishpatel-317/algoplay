import { Link, useParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { CATEGORIES } from '../data/catalog.js'
import { flattenItems, getCategory } from '../utils/catalogUtils.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { PageContainer } from '../components/layout/PageContainer.jsx'
import { TopicCard } from '../components/TopicCard.jsx'
import { GlassCard, IconTile } from '../components/ui'
import { NotFoundPage } from './NotFoundPage.jsx'

export function CategoryPage() {
  const { category: categoryId } = useParams()
  const category = getCategory(categoryId)
  useDocumentTitle(category ? category.title : 'Category Not Found')

  if (!category) {
    return <NotFoundPage />
  }

  const topics = flattenItems()
    .filter((item) => item.categoryId === category.id)
    .map((item) => ({
      ...item,
      category: item.categoryId,
      group: item.groupId,
      icon: item.categoryIcon,
      timeLabel: item.time ?? '—',
      spaceLabel: item.space ?? '—',
    }))
  const availableCount = topics.filter((t) => t.status === 'available').length
  const sectionIndex = CATEGORIES.findIndex((item) => item.id === category.id)
  const sectionNumber = String(sectionIndex + 1).padStart(2, '0')
  const Icon = category.icon

  return (
    <PageContainer
      as="main"
      id="main-content"
      className="flex-1 pt-12 md:pt-14 pb-[var(--section-gap)] section-stack scroll-mt-24"
    >
      <GlassCard as="header" className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-code text-code-sm text-muted">
          <Link to="/" className="hover:text-ink transition-colors duration-150">
            Home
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
              {topics.length} {topics.length === 1 ? 'topic' : 'topics'}
            </div>
            <div className="text-muted">
              {availableCount} available
            </div>
          </div>
        </div>
      </GlassCard>

      <section aria-label={`${category.title} topics`} className="notebook-rule pt-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {topics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>
    </PageContainer>
  )
}
