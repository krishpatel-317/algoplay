import { useId } from 'react'
import { AlertCircle } from 'lucide-react'

export function TextInput({
  id,
  label,
  hideLabel = false,
  icon,
  error,
  helperText,
  className = '',
  inputClassName = '',
  ...props
}) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = error || helperText ? `${inputId}-msg` : undefined

  return (
    <div className={`flex flex-col gap-gutter-xs ${className}`.trim()}>
      {label ? (
        <label
          htmlFor={inputId}
          className={
            hideLabel
              ? 'sr-only'
              : 'font-label text-label-md text-ink'
          }
        >
          {label}
        </label>
      ) : null}

      <div className="relative flex items-center">
        {icon ? (
          <span
            aria-hidden="true"
            className="absolute left-3 inline-flex items-center text-muted pointer-events-none"
          >
            {icon}
          </span>
        ) : null}

        <input
          id={inputId}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={messageId}
          className={`w-full rounded bg-white text-ink placeholder:text-muted font-body text-body-md py-gutter-sm transition-[border-color,box-shadow] duration-state-change ease-state-change focus-ring ${
            icon ? 'pl-9 pr-gutter-md' : 'px-gutter-md'
          } ${
            error
              ? 'border-2 border-rose'
              : 'border border-control-border hover:border-ink'
          } ${inputClassName}`.trim()}
          {...props}
        />
      </div>

      {error ? (
        <p
          id={messageId}
          role="alert"
          className="inline-flex items-center gap-1 font-body text-body-sm text-rose"
        >
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={messageId} className="font-body text-body-sm text-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  )
}
