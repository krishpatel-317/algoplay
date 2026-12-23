import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { HelpCircle, Sparkles, UserCheck } from 'lucide-react'
import { ARRAY_QUIZ } from '../../data/arrayQuiz.js'
import { ARRAY_TOPIC_CONFIG } from '../../data/arrayTopicsConfig.js'
import { useSimulation } from '../../hooks/useSimulation.js'
import {
  parseArrayInput,
  parseIndexInput,
  parseValueInput,
} from '../../utils/arrayValidation.js'
import { getGroup, getItemPath } from '../../utils/catalogUtils.js'
import { ArrayVisualizer } from '../../visualizers/ArrayVisualizer.jsx'
import { Button, SegmentedTabs, Tag } from '../ui'
import { CodePanel } from '../simulation/CodePanel.jsx'
import { OperationInput } from './OperationInput.jsx'
import { PlaybackControls } from '../simulation/PlaybackControls.jsx'
import { TopicQuiz } from '../simulation/TopicQuiz.jsx'

function buildDemoRun(config) {
  return {
    id: `demo-${Date.now()}`,
    type: 'demo',
    steps: config.buildSteps(config.demo),
    autoPlay: true,
  }
}

export function ArrayWorkspace({ operation: propOperation }) {
  const { item: paramOperation } = useParams()
  const navigate = useNavigate()
  const topicId = ARRAY_TOPIC_CONFIG[propOperation]
    ? propOperation
    : ARRAY_TOPIC_CONFIG[paramOperation]
      ? paramOperation
      : 'access'
  const config = ARRAY_TOPIC_CONFIG[topicId]
  const presetArrayText = config.demo.array.join(', ')

  const group = getGroup('array', config.groupId)
  const groupTabs = (group?.items ?? []).map((entry) => ({
    value: entry.id,
    label: entry.title,
  }))

  const [phase, setPhase] = useState('demo')
  const [run, setRun] = useState(() => buildDemoRun(config))
  const [codeUnlocked, setCodeUnlocked] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [appliedRunId, setAppliedRunId] = useState(null)

  const [arrayText, setArrayText] = useState(presetArrayText)
  const [systemArrayText, setSystemArrayText] = useState(null)
  const [indexText, setIndexText] = useState(
    config.demo.index !== undefined ? String(config.demo.index) : '',
  )
  const [valueText, setValueText] = useState(
    config.demo.value !== undefined ? String(config.demo.value) : '',
  )
  const [targetText, setTargetText] = useState(
    config.demo.target !== undefined ? String(config.demo.target) : '',
  )
  const [touched, setTouched] = useState({
    array: false,
    index: false,
    value: false,
    target: false,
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
      if (config.carryForwardResult) {
        const nextText = finalStep.array.join(', ')
        setArrayText(nextText)
        setSystemArrayText(nextText)
        setTouched({ array: false, index: false, value: false, target: false })
        setSubmittedOnce(false)
      }
    }
  }

  const simulation = useSimulation(run.steps, {
    autoPlay: run.autoPlay,
    onReachEnd: handleReachEnd,
  })

  const needsIndex =
    config.inputMode === 'array-index' ||
    config.inputMode === 'array-index-value'
  const needsValue = config.inputMode === 'array-index-value'
  const needsTarget = config.inputMode === 'array-target'

  const isSystemGrown =
    config.carryForwardResult &&
    systemArrayText !== null &&
    arrayText === systemArrayText

  const arrayValidation = parseArrayInput(arrayText, {
    isSystemGrown,
    operation: topicId,
    maxLength: 8,
    requiresSorted: config.requiresSorted,
  })
  const parsedLength = arrayValidation.values ? arrayValidation.values.length : 0
  const indexValidation = parseIndexInput(indexText, {
    operation: topicId,
    arrayLength: parsedLength,
    required: needsIndex,
  })
  const valueValidation = parseValueInput(valueText, { required: needsValue })
  const targetValidation = parseValueInput(targetText, {
    required: needsTarget,
  })

  const isCapacityFull =
    topicId === 'insert' &&
    Array.isArray(arrayValidation.values) &&
    arrayValidation.values.length >= config.capacity

  const showArrayError =
    touched.array ||
    submittedOnce ||
    isCapacityFull ||
    (isSystemGrown && arrayText.trim() === '' && topicId !== 'insert')
  const showIndexError = touched.index || submittedOnce
  const showValueError = touched.value || submittedOnce
  const showTargetError = touched.target || submittedOnce

  const showSortMyArray =
    config.requiresSorted &&
    arrayValidation.isUnsorted &&
    Array.isArray(arrayValidation.values)

  const handleGroupTabChange = (nextId) => {
    if (nextId !== topicId) {
      navigate(getItemPath('array', config.groupId, nextId))
    }
  }

  const handleSkipDemo = () => {
    simulation.jumpTo(Math.max(0, run.steps.length - 1))
    setPhase('user')
  }

  const handleReplayDemo = () => {
    setPhase('demo')
    setRun(buildDemoRun(config))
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

  const handleTargetChange = (nextText) => {
    simulation.pause()
    setTargetText(nextText)
    setTouched((prev) => ({ ...prev, target: true }))
  }

  const handleSortMyArray = () => {
    if (!Array.isArray(arrayValidation.values)) return
    simulation.pause()
    const sorted = [...arrayValidation.values].sort((a, b) => a - b)
    setArrayText(sorted.join(', '))
    setSystemArrayText(null)
    setTouched((prev) => ({ ...prev, array: false }))
    setSubmittedOnce(false)
  }

  const handleResetArray = () => {
    simulation.pause()
    setArrayText(presetArrayText)
    setSystemArrayText(null)
    setIndexText(config.demo.index !== undefined ? String(config.demo.index) : '')
    setValueText(config.demo.value !== undefined ? String(config.demo.value) : '')
    setTargetText(
      config.demo.target !== undefined ? String(config.demo.target) : '',
    )
    setTouched({ array: false, index: false, value: false, target: false })
    setSubmittedOnce(false)
  }

  const handleRunSubmit = () => {
    setSubmittedOnce(true)
    setTouched({ array: true, index: true, value: true, target: true })

    if (
      arrayValidation.error ||
      !arrayValidation.values ||
      indexValidation.error ||
      valueValidation.error ||
      targetValidation.error
    ) {
      return
    }

    const nextSteps = config.buildSteps({
      array: arrayValidation.values,
      index: indexValidation.value ?? 0,
      value: valueValidation.value ?? 0,
      target: targetValidation.value ?? 0,
    })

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
      {/* Group topic switcher + current phase tag */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <SegmentedTabs
          idPrefix={`array-${config.groupId}`}
          label={`${group?.title ?? 'Array'} topics`}
          size="sm"
          value={topicId}
          onChange={handleGroupTabChange}
          options={groupTabs}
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
            capacity={config.capacity}
            showCapacity={config.groupId === 'operations'}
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

      {/* Operation / algorithm input form */}
      <OperationInput
        inputMode={config.inputMode}
        runLabel={config.runLabel}
        capacity={config.capacity}
        showCapacityHint={config.groupId === 'operations'}
        arrayText={arrayText}
        onArrayTextChange={handleArrayChange}
        arrayError={showArrayError ? arrayValidation.error : ''}
        indexText={indexText}
        onIndexTextChange={handleIndexChange}
        indexError={showIndexError ? indexValidation.error : ''}
        valueText={valueText}
        onValueTextChange={handleValueChange}
        valueError={showValueError ? valueValidation.error : ''}
        targetText={targetText}
        onTargetTextChange={handleTargetChange}
        targetError={showTargetError ? targetValidation.error : ''}
        disabled={phase === 'demo'}
        isCapacityFull={isCapacityFull}
        showSortMyArray={showSortMyArray}
        onSortMyArray={handleSortMyArray}
        onSubmit={handleRunSubmit}
        onResetArray={handleResetArray}
      />

      {/* C++ code + Attempt quiz (unlocked once a user run reaches its last step) */}
      {codeUnlocked ? (
        <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-ink/12">
          <CodePanel
            topic="array"
            operation={topicId}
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
              key={topicId}
              title={config.label}
              questions={ARRAY_QUIZ[topicId] ?? []}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
