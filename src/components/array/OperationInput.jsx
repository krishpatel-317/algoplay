import { ArrowUpDown, Play, RotateCcw } from 'lucide-react'
import { Button, TextInput } from '../ui'

export function OperationInput({
  inputMode = 'array-only',
  runLabel = 'Run',
  capacity = 8,
  showCapacityHint = false,
  arrayText,
  onArrayTextChange,
  arrayError,
  indexText,
  onIndexTextChange,
  indexError,
  valueText,
  onValueTextChange,
  valueError,
  targetText,
  onTargetTextChange,
  targetError,
  disabled = false,
  isCapacityFull = false,
  showSortMyArray = false,
  onSortMyArray,
  onSubmit,
  onResetArray,
}) {
  const showIndex =
    inputMode === 'array-index' || inputMode === 'array-index-value'
  const showValue = inputMode === 'array-index-value'
  const showTarget = inputMode === 'array-target'
  const hasSecondaryField = showIndex || showTarget

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!disabled) onSubmit?.()
      }}
      noValidate
      className="surface-inner p-gutter-md flex flex-col gap-gutter-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-headline text-headline-sm text-ink">
            {disabled ? 'Demo in progress' : 'Your turn'}
          </h3>
          <p className="font-body text-body-sm text-muted">
            {disabled
              ? 'Skip the demo or wait for it to finish to edit values and run your own input.'
              : showCapacityHint
                ? `Enter 1–8 comma-separated integers (-999 to 999). Capacity is ${capacity}.`
                : 'Enter 1–8 comma-separated integers (-999 to 999).'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-md items-start">
        <TextInput
          label="Array elements"
          placeholder="10, 20, 30, 40, 50"
          value={arrayText}
          onChange={(e) => onArrayTextChange?.(e.target.value)}
          error={arrayError}
          disabled={disabled}
          className={
            showIndex && showValue
              ? 'sm:col-span-2 lg:col-span-6'
              : hasSecondaryField
                ? 'sm:col-span-1 lg:col-span-8'
                : 'sm:col-span-2 lg:col-span-12'
          }
          inputClassName="font-code text-code-md"
        />

        {showIndex ? (
          <TextInput
            label="Index"
            placeholder="0"
            inputMode="numeric"
            value={indexText}
            onChange={(e) => onIndexTextChange?.(e.target.value)}
            error={indexError}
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
            className="lg:col-span-3"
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
        <Button
          type="submit"
          variant="primary"
          disabled={disabled || isCapacityFull}
          icon={<Play size={15} strokeWidth={1.75} />}
        >
          {runLabel}
        </Button>

        {showSortMyArray ? (
          <Button
            type="button"
            variant="secondary"
            disabled={disabled}
            onClick={onSortMyArray}
            icon={<ArrowUpDown size={15} strokeWidth={1.75} />}
          >
            Sort my array
          </Button>
        ) : null}

        <Button
          type="button"
          variant="secondary"
          disabled={disabled}
          onClick={onResetArray}
          icon={<RotateCcw size={15} strokeWidth={1.75} />}
        >
          Reset array
        </Button>
      </div>
    </form>
  )
}
