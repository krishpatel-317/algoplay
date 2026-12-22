import { Play, RotateCcw } from 'lucide-react'
import { Button, TextInput } from '../ui'

const RUN_LABELS = {
  access: 'Run access',
  insert: 'Run insert',
  delete: 'Run delete',
  traverse: 'Run traverse',
}

export function OperationInput({
  operation,
  arrayText,
  onArrayTextChange,
  arrayError,
  indexText,
  onIndexTextChange,
  indexError,
  valueText,
  onValueTextChange,
  valueError,
  disabled = false,
  isCapacityFull = false,
  onSubmit,
  onResetArray,
}) {
  const showIndex = operation !== 'traverse'
  const showValue = operation === 'insert'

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
              : 'Enter 1–8 comma-separated integers (-999 to 999). Capacity is 10.'}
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
              : showIndex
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
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        <Button
          type="submit"
          variant="primary"
          disabled={disabled || isCapacityFull}
          icon={<Play size={15} strokeWidth={1.75} />}
        >
          {RUN_LABELS[operation] ?? 'Run'}
        </Button>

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
