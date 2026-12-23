import {
  ArrowLeft,
  ArrowRight,
  Link2,
  Play,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react'
import { Button, TextInput } from '../ui'

const MODES = [
  { id: 'head', label: 'Head' },
  { id: 'tail', label: 'Tail' },
  { id: 'position', label: 'Position' },
]

export function LinkedListInput({
  topicId,
  listText,
  onListTextChange,
  listError,
  mode,
  onModeChange,
  positionText,
  onPositionTextChange,
  positionError,
  valueText,
  onValueTextChange,
  valueError,
  targetText,
  onTargetTextChange,
  targetError,
  disabled = false,
  onRunPrimary,
  onWalkForward,
  onWalkBackward,
  onResetList,
  onPreviewAction,
}) {
  const isModifyOp = topicId === 'insertion' || topicId === 'deletion'
  const showPosition = isModifyOp && mode === 'position'
  const showValue = topicId === 'insertion'
  const showTarget = topicId === 'searching'

  const handleSubmit = (e) => {
    e.preventDefault()
    if (disabled) return
    if (topicId === 'doubly') {
      onWalkForward?.()
    } else {
      onRunPrimary?.()
    }
  }

  const primaryLabel =
    topicId === 'singly'
      ? 'Walk'
      : topicId === 'traversal'
        ? 'Traverse'
        : topicId === 'insertion'
          ? 'Insert'
          : topicId === 'deletion'
            ? 'Delete'
            : topicId === 'searching'
              ? 'Search'
              : 'Reverse'

  const PrimaryIcon =
    topicId === 'insertion' ? (
      <Plus size={15} strokeWidth={1.75} />
    ) : topicId === 'deletion' ? (
      <Trash2 size={15} strokeWidth={1.75} />
    ) : topicId === 'searching' ? (
      <Search size={15} strokeWidth={1.75} />
    ) : topicId === 'reverse' ? (
      <Link2 size={15} strokeWidth={1.75} />
    ) : (
      <Play size={15} strokeWidth={1.75} />
    )

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-inner p-gutter-md flex flex-col gap-gutter-md"
    >
      <div className="flex flex-col gap-0.5">
        <h3 className="font-headline text-headline-sm text-ink">
          {disabled ? 'Running simulation' : 'Your turn'}
        </h3>
        <p className="font-body text-body-sm text-muted">
          {disabled
            ? 'Wait for the current run to finish, or skip the demo to take control.'
            : 'Starting list: 0–6 integers (-999 to 999). Maximum 8 nodes after insertions.'}
        </p>
      </div>

      {isModifyOp ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label text-label-md text-ink mr-1">
            Where:
          </span>
          <div role="group" aria-label="Target location" className="inline-flex flex-wrap gap-1.5">
            {MODES.map((m) => {
              const active = mode === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => onModeChange?.(m.id)}
                  className={`glass-interactive min-h-[40px] px-3 rounded border font-label text-label-md cursor-pointer disabled:opacity-50 ${
                    active
                      ? 'bg-cobalt-tint text-on-cobalt-tint border-cobalt-text/40 font-semibold'
                      : 'bg-white text-ink border-control-border'
                  }`}
                >
                  {m.label}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-md items-start">
        <TextInput
          label="Starting list"
          placeholder="10, 20, 30 (leave blank for empty)"
          value={listText}
          onChange={(e) => onListTextChange?.(e.target.value)}
          error={listError}
          disabled={disabled}
          className={
            showPosition && showValue
              ? 'sm:col-span-2 lg:col-span-6'
              : showPosition || showValue || showTarget
                ? 'sm:col-span-1 lg:col-span-8'
                : 'sm:col-span-2 lg:col-span-12'
          }
          inputClassName="font-code text-code-md"
        />

        {showPosition ? (
          <TextInput
            label="Position (0-indexed)"
            placeholder="0"
            inputMode="numeric"
            value={positionText}
            onChange={(e) => onPositionTextChange?.(e.target.value)}
            error={positionError}
            disabled={disabled}
            className={showValue ? 'lg:col-span-3' : 'lg:col-span-4'}
            inputClassName="font-code text-code-md"
          />
        ) : null}

        {showValue ? (
          <TextInput
            label="Value"
            placeholder="25"
            inputMode="numeric"
            value={valueText}
            onChange={(e) => onValueTextChange?.(e.target.value)}
            error={valueError}
            disabled={disabled}
            className={showPosition ? 'lg:col-span-3' : 'lg:col-span-4'}
            inputClassName="font-code text-code-md"
          />
        ) : null}

        {showTarget ? (
          <TextInput
            label="Target value"
            placeholder="30"
            inputMode="numeric"
            value={targetText}
            onChange={(e) => onTargetTextChange?.(e.target.value)}
            error={targetError}
            disabled={disabled}
            className="lg:col-span-4"
            inputClassName="font-code text-code-md"
          />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        {topicId === 'doubly' ? (
          <>
            <Button
              type="submit"
              variant="primary"
              disabled={disabled}
              onMouseEnter={() => onPreviewAction?.('d-fwd-sig')}
              onFocus={() => onPreviewAction?.('d-fwd-sig')}
              iconRight={<ArrowRight size={15} strokeWidth={1.75} />}
            >
              Forward
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={disabled}
              onMouseEnter={() => onPreviewAction?.('d-bwd-sig')}
              onFocus={() => onPreviewAction?.('d-bwd-sig')}
              onClick={onWalkBackward}
              icon={<ArrowLeft size={15} strokeWidth={1.75} />}
            >
              Backward
            </Button>
          </>
        ) : (
          <Button
            type="submit"
            variant="primary"
            disabled={disabled}
            icon={PrimaryIcon}
          >
            {primaryLabel}
          </Button>
        )}

        <Button
          type="button"
          variant="secondary"
          disabled={disabled}
          onClick={onResetList}
          icon={<RotateCcw size={15} strokeWidth={1.75} />}
        >
          Reset list
        </Button>
      </div>
    </form>
  )
}
