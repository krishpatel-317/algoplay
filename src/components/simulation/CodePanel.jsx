import { ArrowRight, Code2 } from 'lucide-react'
import { CODE_SNIPPETS } from '../../data/codeSnippets.js'
import { Tag } from '../ui'

export function CodePanel({ topic = 'array', operation, activeLine }) {
  const snippet = CODE_SNIPPETS[topic]?.[operation]?.cpp
  if (!snippet) return null

  return (
    <section
      aria-label="C++ code reference"
      className="surface-inner p-gutter-md flex flex-col gap-gutter-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Code2 size={16} strokeWidth={1.75} aria-hidden="true" className="text-cobalt-text" />
          <h3 className="font-headline text-headline-sm text-ink">
            C++ Implementation
          </h3>
        </div>
        <Tag tone="cobalt" size="sm">
          {snippet.label}
        </Tag>
      </div>

      <div
        role="region"
        aria-label="C++ source code"
        tabIndex={0}
        className="overflow-x-auto rounded border border-ink/15 bg-white"
      >
        <pre className="m-0 py-2 font-code text-code-md leading-6">
          <code className="block min-w-max">
            {snippet.lines.map((line, idx) => {
              const isActive = line.key === activeLine
              return (
                <div
                  key={line.key}
                  aria-current={isActive ? 'step' : undefined}
                  className={`flex items-center gap-3 px-3 py-0.5 whitespace-pre ${
                    isActive
                      ? 'bg-cobalt-tint text-on-cobalt-tint border-l-2 border-cobalt font-medium'
                      : 'text-ink border-l-2 border-transparent'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-3.5 shrink-0 inline-flex items-center justify-center"
                  >
                    {isActive ? (
                      <ArrowRight size={13} strokeWidth={2} />
                    ) : null}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-5 text-right text-code-sm text-muted select-none tabular-nums shrink-0"
                  >
                    {idx + 1}
                  </span>
                  <span>{line.text}</span>
                </div>
              )
            })}
          </code>
        </pre>
      </div>
    </section>
  )
}
