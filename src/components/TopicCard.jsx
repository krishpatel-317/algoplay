import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { GlassCard, IconTile, Tag } from './ui'
import { getCategory, getItemPath } from '../utils/catalogUtils.js'

export function TopicCard({ topic }) {
  const Icon = topic.icon
  const category = getCategory(topic.category)
  const tone = category?.tone ?? 'cobalt'
  const isAvailable = topic.status === 'available'

  if (!isAvailable) {
    return (
      <article
        aria-disabled="true"
        className="h-full rounded-md border border-dashed border-ink/25 bg-white/40 p-gutter-lg flex flex-col justify-between gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <IconTile tone="ink" size="sm" className="opacity-75">
                <Icon />
              </IconTile>
              <h3 className="font-headline text-headline-sm text-muted">
                {topic.title}
              </h3>
            </div>
            <Tag tone="neutral" size="sm" className="shrink-0">
              Soon
            </Tag>
          </div>
          <p className="font-body text-body-md text-muted">
            {topic.description}
          </p>
        </div>

        <div className="mt-auto pt-gutter-sm border-t border-ink/12 flex items-center justify-between gap-2 min-h-[28px] font-code text-code-sm tabular-nums">
          <span className="text-muted">{topic.timeLabel}</span>
          <span className="text-muted">In queue</span>
        </div>
      </article>
    )
  }

  return (
    <Link
      to={topic.path ?? getItemPath(topic.category, topic.group, topic.id)}
      className="group block h-full rounded-md focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2"
    >
      <GlassCard
        interactive
        className="h-full p-gutter-lg flex flex-col justify-between gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <IconTile tone={tone} size="sm">
              <Icon />
            </IconTile>
            <h3 className="font-headline text-headline-sm text-ink group-hover:text-cobalt-text transition-colors duration-150">
              {topic.title}
            </h3>
          </div>
          <p className="font-body text-body-md text-muted">
            {topic.description}
          </p>
        </div>

        <div className="mt-auto pt-gutter-sm border-t border-ink/12 flex items-center justify-between gap-2 min-h-[28px]">
          <span className="font-code text-code-sm text-ink tabular-nums">
            {topic.timeLabel}
          </span>
          <span className="inline-flex items-center gap-1 font-label text-label-md text-cobalt-text whitespace-nowrap">
            <span>Launch</span>
            <ArrowRight
              size={14}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </GlassCard>
    </Link>
  )
}
