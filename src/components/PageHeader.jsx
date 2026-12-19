export function PageHeader({ number, title, description, className = '' }) {
  return (
    <header className={`flex flex-col gap-gutter-sm ${className}`.trim()}>
      <div className="flex items-baseline gap-2.5">
        {number ? (
          <span className="font-code text-code-sm text-cobalt-text tabular-nums">
            {number}
          </span>
        ) : null}
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-ink text-balance">
          {title}
        </h1>
      </div>
      {description ? (
        <p className="font-body text-body-lg text-muted max-w-[58ch] text-pretty">
          {description}
        </p>
      ) : null}
    </header>
  )
}
