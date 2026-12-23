/**
 * Shared responsive workspace shell:
 * - >=1024px (lg): 60% visual+controls left, 40% sticky C++ code panel right.
 * - <1024px: single column with C++ code directly below visual+controls.
 * - Quiz appears below once unlocked.
 */
export function WorkspaceLayout({
  tabs,
  phaseTag,
  stage,
  controls,
  input,
  codePanel,
  quiz,
}) {
  return (
    <div className="flex flex-col gap-gutter-md min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        {tabs}
        <div className="flex items-center gap-2">{phaseTag}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-gutter-md items-start">
        <div className="min-w-0 flex flex-col gap-gutter-md">
          {stage}
          {controls}
          {input}
        </div>

        <div className="min-w-0 lg:sticky lg:top-24">{codePanel}</div>
      </div>

      {quiz}
    </div>
  )
}
