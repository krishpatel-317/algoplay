import {
  ArrowRightToLine,
  ArrowUpRightFromSquare,
  CheckCircle2,
  Eye,
  RotateCcw,
} from 'lucide-react'
import { Button, TextInput } from '../ui'

export function QueueInput({
  topicId,
  queueText,
  onQueueTextChange,
  queueError,
  valueText,
  onValueTextChange,
  valueError,
  disabled = false,
  onEnqueue,
  onDequeue,
  onPeek,
  onCheck,
  onResetQueue,
  onPreviewAction,
}) {
  const showValueInput =
    topicId === 'enqueue-dequeue' ||
    topicId === 'single-ended' ||
    topicId === 'circular' ||
    topicId === 'using-array'
  const isCheckTopic = topicId === 'is-empty' || topicId === 'is-full'

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (disabled) return
    if (showValueInput) {
      onEnqueue?.()
    } else if (topicId === 'peek-front') {
      onPeek?.()
    } else if (isCheckTopic) {
      onCheck?.()
    }
  }

  return (
    <form
      onSubmit={handleFormSubmit}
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
            : 'Optional starting queue of 0–5 integers (-999 to 999), written front to rear. Capacity is 5.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-start">
        <TextInput
          label="Starting queue (front to rear)"
          placeholder="10, 20, 30 (leave blank for empty)"
          value={queueText}
          onChange={(e) => onQueueTextChange?.(e.target.value)}
          error={queueError}
          disabled={disabled}
          className={showValueInput ? 'sm:col-span-8' : 'sm:col-span-12'}
          inputClassName="font-code text-code-md"
        />

        {showValueInput ? (
          <TextInput
            label="Value to enqueue"
            placeholder="40"
            inputMode="numeric"
            value={valueText}
            onChange={(e) => onValueTextChange?.(e.target.value)}
            error={valueError}
            disabled={disabled}
            className="sm:col-span-4"
            inputClassName="font-code text-code-md"
          />
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        {showValueInput ? (
          <>
            <Button
              type="submit"
              variant="primary"
              disabled={disabled}
              onMouseEnter={() => onPreviewAction?.('enqueue-sig')}
              onFocus={() => onPreviewAction?.('enqueue-sig')}
              icon={<ArrowRightToLine size={15} strokeWidth={1.75} />}
            >
              {topicId === 'single-ended' ? 'Enqueue (rear)' : 'Enqueue'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={disabled}
              onMouseEnter={() => onPreviewAction?.('dequeue-sig')}
              onFocus={() => onPreviewAction?.('dequeue-sig')}
              onClick={onDequeue}
              icon={<ArrowUpRightFromSquare size={15} strokeWidth={1.75} />}
            >
              {topicId === 'single-ended' ? 'Dequeue (front)' : 'Dequeue'}
            </Button>
            {topicId === 'using-array' ? (
              <Button
                type="button"
                variant="secondary"
                disabled={disabled}
                onMouseEnter={() => onPreviewAction?.('peek-sig')}
                onFocus={() => onPreviewAction?.('peek-sig')}
                onClick={onPeek}
                icon={<Eye size={15} strokeWidth={1.75} />}
              >
                Peek
              </Button>
            ) : null}
          </>
        ) : null}

        {topicId === 'peek-front' ? (
          <Button
            type="submit"
            variant="primary"
            disabled={disabled}
            icon={<Eye size={15} strokeWidth={1.75} />}
          >
            Peek Front
          </Button>
        ) : null}

        {isCheckTopic ? (
          <Button
            type="submit"
            variant="primary"
            disabled={disabled}
            icon={<CheckCircle2 size={15} strokeWidth={1.75} />}
          >
            {topicId === 'is-empty' ? 'Check isEmpty()' : 'Check isFull()'}
          </Button>
        ) : null}

        <Button
          type="button"
          variant="secondary"
          disabled={disabled}
          onClick={onResetQueue}
          icon={<RotateCcw size={15} strokeWidth={1.75} />}
        >
          Reset queue
        </Button>
      </div>
    </form>
  )
}
