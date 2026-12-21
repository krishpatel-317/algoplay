import { useId } from 'react'
import { AlertCircle } from 'lucide-react'

export function TextInput({
  id,
  label,
  hideLabel = false,
  icon,
  error,
  announceError = true,
  helperText,
  pill = false,
  className = '',
  inputClassName = '',
  ...props
}) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = error || helperText ? `${inputId}-msg` : undefined

  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      {label ? (
        <label
          htmlFor={inputId}
          className={
            hideLabel ? 'sr-only' : 'font-label text-label-md text-ink'
          }
        >
          {label}
        </label>
      ) : null}

      <div
        aria-disabled={props.disabled ? 'true' : undefined}
        className={`glass-interactive relative flex items-center bg-white border ${
          pill
            ? 'rounded-full shadow-[0_2px_10px_-2px_rgba(15,23,42,0.06)]'
            : 'rounded'
        } ${
          error
            ? 'border-2 border-rose'
            : pill
              ? 'border-ink/12'
              : 'border-control-border'
        } ${
          props.disabled ? 'opacity-50 cursor-not-allowed' : ''
        } has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-cobalt has-[input:focus-visible]:outline-offset-[3px]`.trim()}
      >
        {icon ? (
          <span
            aria-hidden="true"
            className={`absolute ${pill ? 'left-4' : 'left-3'} inline-flex items-center text-muted pointer-events-none z-10`}
          >
            {icon}
          </span>
        ) : null}

        <input
          id={inputId}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={messageId}
          className={`w-full ${pill ? 'min-h-[44px] rounded-full' : 'min-h-[40px] rounded'} bg-transparent text-ink placeholder:text-muted font-body text-body-md py-gutter-sm focus:outline-none disabled:cursor-not-allowed ${
            icon ? (pill ? 'pl-11 pr-5' : 'pl-9 pr-gutter-md') : pill ? 'px-5' : 'px-gutter-md'
          } ${inputClassName}`.trim()}
          {...props}
        />
      </div>

      {error ? (
        <p
          id={messageId}
          role={announceError ? 'alert' : undefined}
          className="inline-flex items-center gap-1.5 font-body text-body-sm text-rose"
        >
          <AlertCircle size={14} strokeWidth={1.75} aria-hidden="true" />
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
