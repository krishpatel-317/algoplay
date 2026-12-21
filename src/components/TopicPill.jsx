import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Tag } from './ui'

export function TopicPill({ item, to, onSelect, className = '' }) {
  const isAvailable = item.status === 'available'

  if (!isAvailable) {
    return (
      <span
        aria-disabled="true"
        className={`min-h-[36px] px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 border border-dashed border-ink/20 bg-white/35 text-muted font-label text-label-md opacity-75 select-none cursor-not-allowed ${className}`.trim()}
      >
        <span>{item.title}</span>
        <Tag tone="neutral" size="sm" className="text-[10px] px-1.5 py-0.5">
          Soon
        </Tag>
      </span>
    )
  }

  return (
    <Link
      to={to}
      onClick={onSelect}
      className={`group ui-lift min-h-[36px] px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 bg-white/80 hover:bg-white border border-ink/14 hover:border-cobalt/45 text-ink hover:text-cobalt-text font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_6px_-2px_rgba(15,23,42,0.08)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-cobalt focus-visible:outline-offset-2 ${className}`.trim()}
    >
      <span>{item.title}</span>
      <ArrowRight
        size={12}
        strokeWidth={1.75}
        aria-hidden="true"
        className="text-muted group-hover:text-cobalt-text transition-transform duration-150 group-hover:translate-x-0.5"
      />
    </Link>
  )
}
