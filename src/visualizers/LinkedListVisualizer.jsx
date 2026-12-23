import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Ban,
  CheckCircle2,
  GitCompareArrows,
  Link2,
} from 'lucide-react'
import { MotionConfig, motion, useReducedMotion } from 'motion/react'
import { Tag } from '../components/ui'

const NODE_W = 112
const GAP_W = 48
const PITCH = NODE_W + GAP_W
const NODE_H = 60
const BADGE_H = 34

const HIGHLIGHT_STYLES = {
  active: {
    border: 'border-cobalt text-cobalt-text',
    tone: 'cobalt',
    fallbackLabel: 'active',
    Icon: Activity,
  },
  compare: {
    border: 'border-amber text-amber-text',
    tone: 'amber',
    fallbackLabel: 'checking',
    Icon: GitCompareArrows,
  },
  done: {
    border: 'border-emerald text-emerald',
    tone: 'emerald',
    fallbackLabel: 'done',
    Icon: CheckCircle2,
  },
  shift: {
    border: 'border-rose text-rose',
    tone: 'rose',
    fallbackLabel: 'unlink',
    Icon: AlertTriangle,
  },
  out: {
    border: 'border-ink/35 text-muted',
    tone: 'neutral',
    fallbackLabel: 'checked',
    Icon: Ban,
  },
}

function getPointerBadge(node, headId, tailId, pointers, doubly) {
  const parts = []
  if (node.id === headId) parts.push('HEAD')
  if (doubly && node.id === tailId) parts.push('TAIL')
  const ptr = pointers?.[node.id]
  if (ptr) {
    for (const token of ptr.split('·')) {
      const clean = token.trim()
      if (clean && !parts.includes(clean.toUpperCase()) && !parts.includes(clean)) {
        parts.push(clean)
      }
    }
  }
  return parts.join(' · ')
}

/**
 * Pure single-step Linked List visualizer. Renders stable node cards joined by SVG arrows.
 */
export function LinkedListVisualizer({ step }) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const nodes = step?.nodes ?? []
  const headId = step?.headId ?? null
  const tailId = step?.tailId ?? null
  const doubly = Boolean(step?.doubly)
  const pointers = step?.pointers ?? {}

  if (nodes.length === 0) {
    return (
      <div className="w-full py-gutter-lg px-gutter-md flex flex-col items-center justify-center text-center gap-gutter-sm">
        {step?.statusTag ? (
          <Tag tone={step.statusTag.tone} size="md">
            {step.statusTag.text}
          </Tag>
        ) : null}

        <div className="inline-flex items-center gap-2 font-code text-code-md">
          <Tag tone="cobalt" size="md">
            head
          </Tag>
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" className="text-ink" />
          <span className="px-3 py-1.5 rounded border-2 border-dashed border-ink/30 bg-white/80 text-muted font-medium">
            NULL
          </span>
        </div>

        <p className="font-code text-code-sm text-muted">
          0 nodes in list
        </p>
      </div>
    )
  }

  const indexById = new Map(nodes.map((n, idx) => [n.id, idx]))
  const lastNode = nodes[nodes.length - 1]
  const showTrailingNull = lastNode && lastNode.nextId === null
  const showLeadingNull =
    !doubly && nodes.length > 1 && nodes[0].nextId === null && nodes[0].id !== headId
  const svgWidth =
    nodes.length * NODE_W +
    Math.max(0, nodes.length - 1) * GAP_W +
    (showTrailingNull ? GAP_W : 0)

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col items-center gap-gutter-md">
        {step?.statusTag ? (
          <Tag
            tone={step.statusTag.tone}
            size="md"
            icon={
              step.statusTag.tone === 'rose' ? (
                <AlertTriangle size={13} strokeWidth={1.75} />
              ) : step.statusTag.tone === 'emerald' ? (
                <CheckCircle2 size={13} strokeWidth={1.75} />
              ) : (
                <Link2 size={13} strokeWidth={1.75} />
              )
            }
          >
            {step.statusTag.text}
          </Tag>
        ) : null}

        <div
          role="region"
          aria-label={doubly ? 'Doubly linked list nodes' : 'Singly linked list nodes'}
          className="w-full overflow-x-auto pb-2"
        >
          <div className="inline-flex min-w-full justify-center px-3 pt-4">
            <div className="flex items-start">
              {showLeadingNull ? (
                <div
                  style={{ paddingTop: `${BADGE_H}px` }}
                  className="flex items-center gap-2 mr-3 shrink-0"
                >
                  <div
                    style={{ height: `${NODE_H}px` }}
                    className="px-3 rounded border-2 border-dashed border-ink/30 bg-white/80 flex items-center justify-center font-code text-code-md text-muted font-medium"
                  >
                    NULL
                  </div>
                  <span className="font-code text-code-md text-cobalt-text" aria-hidden="true">
                    ←
                  </span>
                </div>
              ) : null}

              <div className="relative flex items-start">
              {/* SVG link arrows aligned to fixed node pitch */}
              <svg
                width={svgWidth}
                height={NODE_H + 34}
                viewBox={`0 -20 ${svgWidth} ${NODE_H + 34}`}
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute left-0"
                style={{ top: `${BADGE_H}px` }}
              >
                <defs>
                  <marker
                    id="ll-arrow-ink"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 1 1 L 9 5 L 1 9 z" fill="#0F172A" />
                  </marker>
                  <marker
                    id="ll-arrow-cobalt"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 1 1 L 9 5 L 1 9 z" fill="#2563EB" />
                  </marker>
                  <marker
                    id="ll-arrow-muted"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 1 1 L 9 5 L 1 9 z" fill="#475569" />
                  </marker>
                </defs>

                {nodes.map((node, idx) => {
                  const nextIdx = node.nextId ? indexById.get(node.nextId) : null
                  const prevIdx =
                    doubly && node.prevId ? indexById.get(node.prevId) : null
                  const xLeft = idx * PITCH
                  const xRight = xLeft + NODE_W
                  const nextY = doubly ? 21 : 30

                  return (
                    <g key={node.id}>
                      {/* Forward adjacent next arrow */}
                      {nextIdx === idx + 1 ? (
                        <line
                          x1={xRight + 2}
                          y1={nextY}
                          x2={xRight + GAP_W - 4}
                          y2={nextY}
                          stroke="#0F172A"
                          strokeWidth="2"
                          markerEnd="url(#ll-arrow-ink)"
                        />
                      ) : null}

                      {/* Reversed adjacent next arrow (points left!) */}
                      {nextIdx === idx - 1 ? (
                        <line
                          x1={xLeft - 2}
                          y1={30}
                          x2={xLeft - GAP_W + 4}
                          y2={30}
                          stroke="#2563EB"
                          strokeWidth="2.5"
                          markerEnd="url(#ll-arrow-cobalt)"
                        />
                      ) : null}

                      {/* Non-adjacent jump (e.g. deletion bypass) */}
                      {nextIdx !== null &&
                      nextIdx !== undefined &&
                      nextIdx !== idx + 1 &&
                      nextIdx !== idx - 1 ? (
                        <path
                          d={`M ${xLeft + NODE_W / 2} 0 Q ${(xLeft + nextIdx * PITCH + NODE_W) / 2} -26 ${nextIdx * PITCH + NODE_W / 2} -2`}
                          stroke="#2563EB"
                          strokeWidth="2"
                          strokeDasharray="4 3"
                          markerEnd="url(#ll-arrow-cobalt)"
                        />
                      ) : null}

                      {/* Trailing NULL arrow for last node */}
                      {idx === nodes.length - 1 && node.nextId === null ? (
                        <line
                          x1={xRight + 2}
                          y1={30}
                          x2={xRight + GAP_W - 4}
                          y2={30}
                          stroke="#475569"
                          strokeWidth="2"
                          markerEnd="url(#ll-arrow-muted)"
                        />
                      ) : null}

                      {/* Doubly prev arrow pointing left */}
                      {doubly && prevIdx === idx - 1 ? (
                        <line
                          x1={xLeft - 2}
                          y1={41}
                          x2={xLeft - GAP_W + 4}
                          y2={41}
                          stroke="#475569"
                          strokeWidth="1.75"
                          markerEnd="url(#ll-arrow-muted)"
                        />
                      ) : null}
                    </g>
                  )
                })}
              </svg>

              {/* Node cards */}
              {nodes.map((node, idx) => {
                const state = step?.highlights?.[node.id]
                const meta = state ? HIGHLIGHT_STYLES[state] : null
                const badge = getPointerBadge(node, headId, tailId, pointers, doubly)
                const isLast = idx === nodes.length - 1
                const cellBorder = meta ? meta.border : 'border-ink text-ink'
                const StateIcon = meta?.Icon
                const pointerLabel =
                  node.nextId === null ? 'NULL' : doubly ? 'prev|next' : 'next'

                return (
                  <motion.div
                    key={node.id}
                    layout={prefersReducedMotion ? false : 'position'}
                    transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                    style={{
                      width: `${NODE_W}px`,
                      marginRight:
                        !isLast || showTrailingNull ? `${GAP_W}px` : '0px',
                    }}
                    className="flex flex-col items-center shrink-0"
                  >
                    <div
                      style={{ height: `${BADGE_H}px` }}
                      className="flex items-center justify-center pb-1.5"
                    >
                      {badge ? (
                        <Tag
                          tone={meta?.tone ?? (node.id === headId ? 'cobalt' : 'neutral')}
                          size="sm"
                          icon={
                            StateIcon ? (
                              <StateIcon size={12} strokeWidth={1.75} />
                            ) : null
                          }
                        >
                          {badge}
                        </Tag>
                      ) : meta ? (
                        <Tag
                          tone={meta.tone}
                          size="sm"
                          icon={
                            StateIcon ? (
                              <StateIcon size={12} strokeWidth={1.75} />
                            ) : null
                          }
                        >
                          {meta.fallbackLabel}
                        </Tag>
                      ) : null}
                    </div>

                    <motion.div
                      initial={false}
                      animate={
                        prefersReducedMotion
                          ? { opacity: state === 'out' ? 0.55 : 1 }
                          : {
                              opacity: state === 'out' ? 0.55 : 1,
                              transform:
                                state === 'active'
                                  ? 'translateY(-3px)'
                                  : 'translateY(0px)',
                            }
                      }
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      aria-label={`Node ${node.value}${
                        badge ? `, ${badge}` : ''
                      }${node.nextId === null ? ', next is NULL' : ''}`}
                      style={{ height: `${NODE_H}px` }}
                      className={`w-full rounded bg-white border-2 grid grid-cols-[1.2fr_0.9fr] overflow-hidden select-none ${cellBorder}`}
                    >
                      <div className="flex items-center justify-center font-code text-headline-sm tabular-nums border-r border-ink/20 px-1">
                        {node.value}
                      </div>
                      <div className="flex items-center justify-center bg-cream/60 font-code text-code-sm text-muted px-1">
                        {pointerLabel}
                      </div>
                    </motion.div>

                    <span className="mt-1.5 font-code text-code-sm text-muted tabular-nums">
                      [{idx}]
                    </span>
                  </motion.div>
                )
              })}

              {showTrailingNull ? (
                <div
                  style={{ paddingTop: `${BADGE_H}px` }}
                  className="flex flex-col items-center shrink-0"
                >
                  <div
                    style={{ height: `${NODE_H}px` }}
                    className="px-3 rounded border-2 border-dashed border-ink/30 bg-white/80 flex items-center justify-center font-code text-code-md text-muted font-medium"
                  >
                    NULL
                  </div>
                </div>
              ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-code text-code-sm text-muted tabular-nums">
          <span>
            nodes = <strong className="text-ink font-medium">{nodes.length}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>{doubly ? 'doubly linked (prev & next)' : 'singly linked (next)'}</span>
        </div>
      </div>
    </MotionConfig>
  )
}
