import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { HelpCircle, Sparkles, UserCheck } from 'lucide-react'
import { ARRAY_QUIZ } from '../../data/arrayQuiz.js'
import {
  ARRAY_CAPACITY,
  accessSteps,
  deleteSteps,
  insertSteps,
  traverseSteps,
} from '../../engine/arraySteps.js'
import { useSimulation } from '../../hooks/useSimulation.js'
import {
  parseArrayInput,
  parseIndexInput,
  parseValueInput,
} from '../../utils/arrayValidation.js'
import { getItemPath } from '../../utils/catalogUtils.js'
import { ArrayVisualizer } from '../../visualizers/ArrayVisualizer.jsx'
import { Button, SegmentedTabs, Tag } from '../ui'
import { CodePanel } from './CodePanel.jsx'
import { OperationInput } from './OperationInput.jsx'
import { PlaybackControls } from './PlaybackControls.jsx'
import { TopicQuiz } from './TopicQuiz.jsx'

const PRESET_ARRAY = [10, 20, 30, 40, 50]
const PRESET_ARRAY_TEXT = PRESET_ARRAY.join(', ')

const PRESETS = {
  access: { label: 'Access', indexText: '2', valueText: '' },
  insert: { label: 'Insert', indexText: '2', valueText: '25' },
  delete: { label: 'Delete', indexText: '1', valueText: '' },
  traverse: { label: 'Traverse', indexText: '', valueText: '' },
}

const OPERATION_TABS = [
  { value: 'access', label: 'Access' },
  { value: 'insert', label: 'Insert' },
  { value: 'delete', label: 'Delete' },
  { value: 'traverse', label: 'Traverse' },
]

function buildSteps(operation, array, index, value) {
  switch (operation) {
    case 'access':
      return accessSteps(array, index)
    case 'insert':
      return insertSteps(array, index, value, ARRAY_CAPACITY)
    case 'delete':
      return deleteSteps(array, index)
    case 'traverse':
    default:
      return traverseSteps(array)
  }
}

function buildDemoRun(operation) {
  const preset = PRESETS[operation] ?? PRESETS.access
  const idx = preset.indexText ? Number(preset.indexText) : 0
  const val = preset.valueText ? Number(preset.valueText) : 0
  return {
    id: `demo-${Date.now()}`,
    type: 'demo',
    steps: buildSteps(operation, PRESET_ARRAY, idx, val),
    autoPlay: true,
  }
}

export function ArrayWorkspace({ operation: propOperation }) {
  const { item: paramOperation } = useParams()
  const navigate = useNavigate()
  const operation = PRESETS[propOperation]
    ? propOperation
    : PRESETS[paramOperation]
      ? paramOperation
      : 'access'
  const preset = PRESETS[operation]

  const [phase, setPhase] = useState('demo')
  const [run, setRun] = useState(() => buildDemoRun(operation))
  const [codeUnlocked, setCodeUnlocked] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [appliedRunId, setAppliedRunId] = useState(null)

  const [arrayText, setArrayText] = useState(PRESET_ARRAY_TEXT)
  const [systemArrayText, setSystemArrayText] = useState(null)
  const [indexText, setIndexText] = useState(preset.indexText)
  const [valueText, setValueText] = useState(preset.valueText)
  const [touched, setTouched] = useState({
    array: false,
    index: false,
    value: false,
  })
  const [submittedOnce, setSubmittedOnce] = useState(false)

  const handleReachEnd = (finalStep) => {
    if (run.type === 'demo') {
      setPhase('user')
      return
    }

    if (run.type === 'user' && finalStep && appliedRunId !== run.id) {
      setAppliedRunId(run.id)
      setCodeUnlocked(true)
      if (operation === 'insert' || operation === 'delete') {
        const nextText = finalStep.array.join(', ')
        setArrayText(nextText)
        setSystemArrayText(nextText)
        setTouched({ array: false, index: false, value: false })
        setSubmittedOnce(false)
      }
    }
  }

  const simulation = useSimulation(run.steps, {
    autoPlay: run.autoPlay,
    onReachEnd: handleReachEnd,
  })

  const isSystemGrown = systemArrayText !== null && arrayText === systemArrayText
  const arrayValidation = parseArrayInput(arrayText, {
    isSystemGrown,
    operation,
  })
  const parsedLength = arrayValidation.values ? arrayValidation.values.length : 0
  const indexValidation = parseIndexInput(indexText, {
    operation,
    arrayLength: parsedLength,
  })
  const valueValidation = parseValueInput(valueText, { operation })

  const isCapacityFull =
    operation === 'insert' &&
    Array.isArray(arrayValidation.values) &&
    arrayValidation.values.length >= ARRAY_CAPACITY

  const showArrayError =
    touched.array ||
    submittedOnce ||
    isCapacityFull ||
    (isSystemGrown && arrayText.trim() === '' && operation !== 'insert')
  const showIndexError = touched.index || submittedOnce
  const showValueError = touched.value || submittedOnce

  const handleOperationTabChange = (nextOp) => {
    if (nextOp !== operation) {
      navigate(getItemPath('array', 'operations', nextOp))
    }
  }

  const handleSkipDemo = () => {
    simulation.jumpTo(Math.max(0, run.steps.length - 1))
    setPhase('user')
  }

  const handleReplayDemo = () => {
    setPhase('demo')
    setRun(buildDemoRun(operation))
  }

  const handleArrayChange = (nextText) => {
    simulation.pause()
    setArrayText(nextText)
    setSystemArrayText(null)
    setTouched((prev) => ({ ...prev, array: true }))
  }

  const handleIndexChange = (nextText) => {
    simulation.pause()
    setIndexText(nextText)
    setTouched((prev) => ({ ...prev, index: true }))
  }

  const handleValueChange = (nextText) => {
    simulation.pause()
    setValueText(nextText)
    setTouched((prev) => ({ ...prev, value: true }))
  }

  const handleResetArray = () => {
    simulation.pause()
    setArrayText(PRESET_ARRAY_TEXT)
    setSystemArrayText(null)
    setIndexText(preset.indexText)
    setValueText(preset.valueText)
    setTouched({ array: false, index: false, value: false })
    setSubmittedOnce(false)
  }

  const handleRunSubmit = () => {
    setSubmittedOnce(true)
    setTouched({ array: true, index: true, value: true })

    if (
      arrayValidation.error ||
      !arrayValidation.values ||
      indexValidation.error ||
      valueValidation.error
    ) {
      return
    }

    const nextSteps = buildSteps(
      operation,
      arrayValidation.values,
      indexValidation.value ?? 0,
      valueValidation.value ?? 0,
    )

    setPhase('user')
    setRun({
      id: `user-${Date.now()}`,
      type: 'user',
      steps: nextSteps,
      autoPlay: true,
    })
  }

  const currentNote = simulation.step?.note ?? ''

  return (
    <div className="flex flex-col gap-gutter-md">
      {/* Operation switcher + current phase tag */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <SegmentedTabs
          idPrefix="array-op"
          label="Array operation"
          size="sm"
          value={operation}
          onChange={handleOperationTabChange}
          options={OPERATION_TABS}
        />

        <div className="flex items-center gap-2">
          <Tag
            tone={phase === 'demo' ? 'cobalt' : 'emerald'}
            size="md"
            icon={
              phase === 'demo' ? (
                <Sparkles size={12} strokeWidth={1.75} />
              ) : (
                <UserCheck size={12} strokeWidth={1.75} />
              )
            }
          >
            {phase === 'demo' ? 'Demo' : 'Your turn'}
          </Tag>
        </div>
      </div>

      {/* Graph-paper stage canvas */}
      <div className="stage-grid-paper min-h-[260px] px-gutter-md sm:px-gutter-lg py-gutter-lg flex flex-col items-center justify-between gap-gutter-md">
        <div className="w-full flex-1 flex items-center justify-center">
          <ArrayVisualizer
            step={simulation.step}
            capacity={ARRAY_CAPACITY}
          />
        </div>

        <div
          aria-live={simulation.isPlaying ? 'off' : 'polite'}
          className="w-full max-w-[68ch] rounded bg-white/90 border border-ink/15 px-gutter-md py-gutter-sm text-center font-body text-body-md text-ink"
        >
          {currentNote}
        </div>
      </div>

      {/* Playback controls */}
      <PlaybackControls
        index={simulation.index}
        totalSteps={simulation.totalSteps}
        isPlaying={simulation.isPlaying}
        isFirst={simulation.isFirst}
        isLast={simulation.isLast}
        speed={simulation.speed}
        phase={phase}
        onPlay={simulation.play}
        onPause={simulation.pause}
        onPrevious={simulation.previous}
        onNext={simulation.next}
        onReset={simulation.reset}
        onSpeedChange={simulation.setSpeed}
        onSkipDemo={handleSkipDemo}
        onReplayDemo={handleReplayDemo}
      />

      {/* Operation input form */}
      <OperationInput
        operation={operation}
        arrayText={arrayText}
        onArrayTextChange={handleArrayChange}
        arrayError={showArrayError ? arrayValidation.error : ''}
        indexText={indexText}
        onIndexTextChange={handleIndexChange}
        indexError={showIndexError ? indexValidation.error : ''}
        valueText={valueText}
        onValueTextChange={handleValueChange}
        valueError={showValueError ? valueValidation.error : ''}
        disabled={phase === 'demo'}
        isCapacityFull={isCapacityFull}
        onSubmit={handleRunSubmit}
        onResetArray={handleResetArray}
      />

      {/* C++ code + Attempt quiz (unlocked once a user run reaches its last step) */}
      {codeUnlocked ? (
        <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-ink/12">
          <CodePanel
            operation={operation}
            activeLine={simulation.step?.line}
          />

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Button
              variant={quizOpen ? 'secondary' : 'primary'}
              onClick={() => setQuizOpen((prev) => !prev)}
              icon={<HelpCircle size={16} strokeWidth={1.75} />}
              aria-expanded={quizOpen}
            >
              {quizOpen ? 'Hide quiz' : 'Attempt quiz'}
            </Button>
          </div>

          {quizOpen ? (
            <TopicQuiz
              key={operation}
              title={preset.label}
              questions={ARRAY_QUIZ[operation] ?? []}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
