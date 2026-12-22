import {
  FastForward,
  Pause,
  Play,
  RotateCcw,
  StepBack,
  StepForward,
} from 'lucide-react'
import { Button, IconButton } from '../ui'
import { SIMULATION_SPEEDS } from '../../hooks/useSimulation.js'

export function PlaybackControls({
  index,
  totalSteps,
  isPlaying,
  isFirst,
  isLast,
  speed,
  phase,
  onPlay,
  onPause,
  onPrevious,
  onNext,
  onReset,
  onSpeedChange,
  onSkipDemo,
  onReplayDemo,
}) {
  const displayStep = totalSteps > 0 ? index + 1 : 0

  return (
    <div className="surface-inner p-gutter-sm sm:px-gutter-md flex flex-wrap items-center justify-between gap-gutter-sm">
      <div className="flex items-center gap-1.5">
        <IconButton
          label="Previous step"
          variant="secondary"
          disabled={isFirst}
          onClick={onPrevious}
        >
          <StepBack size={16} strokeWidth={1.75} />
        </IconButton>

        <IconButton
          label={isPlaying ? 'Pause simulation' : 'Play simulation'}
          variant="primary"
          disabled={totalSteps <= 1}
          onClick={isPlaying ? onPause : onPlay}
        >
          {isPlaying ? (
            <Pause size={16} strokeWidth={1.75} />
          ) : (
            <Play size={16} strokeWidth={1.75} />
          )}
        </IconButton>

        <IconButton
          label="Next step"
          variant="secondary"
          disabled={isLast}
          onClick={onNext}
        >
          <StepForward size={16} strokeWidth={1.75} />
        </IconButton>

        <IconButton
          label="Reset to step 1"
          variant="ghost"
          disabled={isFirst && !isPlaying}
          onClick={onReset}
        >
          <RotateCcw size={16} strokeWidth={1.75} />
        </IconButton>

        <span className="ml-2 font-code text-code-sm text-muted tabular-nums whitespace-nowrap">
          Step {displayStep} of {totalSteps}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        <div
          role="group"
          aria-label="Playback speed"
          className="inline-flex items-center gap-1"
        >
          {SIMULATION_SPEEDS.map((option) => {
            const active = speed === option
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => onSpeedChange?.(option)}
                className={`glass-interactive min-h-[40px] px-2.5 rounded border font-code text-code-sm tabular-nums cursor-pointer ${
                  active
                    ? 'bg-cobalt-tint text-on-cobalt-tint border-cobalt-text/40 font-semibold'
                    : 'bg-white text-ink border-control-border'
                }`}
              >
                {option}x
              </button>
            )
          })}
        </div>

        {phase === 'demo' ? (
          <Button
            variant="secondary"
            size="sm"
            onClick={onSkipDemo}
            icon={<FastForward size={14} strokeWidth={1.75} />}
          >
            Skip demo
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={onReplayDemo}
            icon={<RotateCcw size={14} strokeWidth={1.75} />}
          >
            Replay demo
          </Button>
        )}
      </div>
    </div>
  )
}
