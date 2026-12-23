import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { HelpCircle, Sparkles, UserCheck } from 'lucide-react'
import { STACK_QUIZ } from '../../data/stackQuiz.js'
import {
  STACK_CAPACITY,
  isEmptySteps,
  isFullSteps,
  peekSteps,
  popSteps,
  pushSteps,
  stackSequenceSteps,
} from '../../engine/stackSteps.js'
import { useSimulation } from '../../hooks/useSimulation.js'
import { parseValueInput } from '../../utils/arrayValidation.js'
import { getGroup, getItemPath } from '../../utils/catalogUtils.js'
import { parseStackInput } from '../../utils/stackValidation.js'
import { StackVisualizer } from '../../visualizers/StackVisualizer.jsx'
import { CodePanel } from '../simulation/CodePanel.jsx'
import { PlaybackControls } from '../simulation/PlaybackControls.jsx'
import { TopicQuiz } from '../simulation/TopicQuiz.jsx'
import { WorkspaceLayout } from '../simulation/WorkspaceLayout.jsx'
import { Button, SegmentedTabs, Tag } from '../ui'
import { StackInput } from './StackInput.jsx'

const STACK_TOPICS = {
  'push-pop': {
    label: 'Push & Pop',
    groupId: 'operations',
    mode: 'std',
    initialStack: [10],
    defaultValue: '30',
    buildDemo: () =>
      stackSequenceSteps(
        [],
        [
          { type: 'push', value: 10 },
          { type: 'push', value: 20 },
          { type: 'pop' },
        ],
        { mode: 'std' },
      ),
  },
  peek: {
    label: 'Peek',
    groupId: 'operations',
    mode: 'std',
    initialStack: [10, 20, 30],
    defaultValue: '',
    buildDemo: () => peekSteps([10, 20, 30], { mode: 'std' }),
  },
  'is-empty': {
    label: 'Is Empty',
    groupId: 'operations',
    mode: 'std',
    initialStack: [],
    defaultValue: '',
    buildDemo: () =>
      stackSequenceSteps(
        [],
        [
          { type: 'isEmpty', stack: [10] },
          { type: 'isEmpty', stack: [] },
        ],
        { mode: 'std' },
      ),
  },
  'is-full': {
    label: 'Is Full',
    groupId: 'operations',
    mode: 'std',
    initialStack: [1, 2, 3, 4, 5],
    defaultValue: '',
    buildDemo: () =>
      stackSequenceSteps(
        [],
        [
          { type: 'isFull', stack: [1, 2, 3, 4] },
          { type: 'isFull', stack: [1, 2, 3, 4, 5] },
        ],
        { mode: 'std' },
      ),
  },
  'using-array': {
    label: 'Using Array',
    groupId: 'implementation',
    mode: 'manual',
    initialStack: [10],
    defaultValue: '25',
    buildDemo: () =>
      stackSequenceSteps(
        [],
        [
          { type: 'push', value: 10 },
          { type: 'push', value: 20 },
          { type: 'peek' },
          { type: 'pop' },
        ],
        { mode: 'manual' },
      ),
  },
}

function buildDemoRun(topicId) {
  const meta = STACK_TOPICS[topicId] ?? STACK_TOPICS['push-pop']
  return {
    id: `demo-${Date.now()}`,
    type: 'demo',
    steps: meta.buildDemo(),
    autoPlay: true,
  }
}

export function StackWorkspace({ topicId: propTopicId }) {
  const { item: paramTopicId } = useParams()
  const navigate = useNavigate()
  const topicId = STACK_TOPICS[propTopicId]
    ? propTopicId
    : STACK_TOPICS[paramTopicId]
      ? paramTopicId
      : 'push-pop'
  const meta = STACK_TOPICS[topicId]

  const group = getGroup('stack', meta.groupId)
  const groupTabs = (group?.items ?? [])
    .filter((entry) => entry.status === 'available')
    .map((entry) => ({
      value: entry.id,
      label: entry.title,
    }))

  const [phase, setPhase] = useState('demo')
  const [run, setRun] = useState(() => buildDemoRun(topicId))
  const [quizUnlocked, setQuizUnlocked] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)
  const [appliedRunId, setAppliedRunId] = useState(null)
  const [previewLineKey, setPreviewLineKey] = useState(null)

  const [stackText, setStackText] = useState(meta.initialStack.join(', '))
  const [valueText, setValueText] = useState(meta.defaultValue)
  const [touched, setTouched] = useState({ stack: false, value: false })
  const [submittedPush, setSubmittedPush] = useState(false)
  const [submittedAction, setSubmittedAction] = useState(false)

  const handleReachEnd = (finalStep) => {
    if (run.type === 'demo') {
      setPhase('user')
      return
    }

    if (run.type === 'user' && finalStep && appliedRunId !== run.id) {
      setAppliedRunId(run.id)
      setQuizUnlocked(true)
      setStackText(finalStep.array.join(', '))
      setTouched({ stack: false, value: false })
      setSubmittedPush(false)
      setSubmittedAction(false)
    }
  }

  const simulation = useSimulation(run.steps, {
    autoPlay: run.autoPlay,
    onReachEnd: handleReachEnd,
  })

  const stackValidation = parseStackInput(stackText, STACK_CAPACITY)
  const valueValidation = parseValueInput(valueText, { required: true })

  const showStackError = touched.stack || submittedAction || submittedPush
  const showValueError = touched.value || submittedPush

  const handleGroupTabChange = (nextId) => {
    if (nextId !== topicId) {
      navigate(getItemPath('stack', meta.groupId, nextId))
    }
  }

  const handleSkipDemo = () => {
    simulation.jumpTo(Math.max(0, run.steps.length - 1))
    setPhase('user')
  }

  const handleReplayDemo = () => {
    setPhase('demo')
    setRun(buildDemoRun(topicId))
  }

  const handleStackTextChange = (nextText) => {
    simulation.pause()
    setStackText(nextText)
    setTouched((prev) => ({ ...prev, stack: true }))
  }

  const handleValueTextChange = (nextText) => {
    simulation.pause()
    setValueText(nextText)
    setTouched((prev) => ({ ...prev, value: true }))
  }

  const startUserRun = (steps) => {
    setPhase('user')
    setRun({
      id: `user-${Date.now()}`,
      type: 'user',
      steps,
      autoPlay: true,
    })
  }

  const stepMode = meta.mode ?? 'manual'

  const handlePush = () => {
    setSubmittedAction(true)
    setSubmittedPush(true)
    setTouched({ stack: true, value: true })
    if (
      stackValidation.error ||
      !stackValidation.values ||
      valueValidation.error
    ) {
      return
    }
    startUserRun(pushSteps(stackValidation.values, valueValidation.value, { mode: stepMode }))
  }

  const handlePop = () => {
    setSubmittedAction(true)
    setSubmittedPush(false)
    setTouched((prev) => ({ ...prev, stack: true }))
    if (stackValidation.error || !stackValidation.values) {
      return
    }
    startUserRun(popSteps(stackValidation.values, { mode: stepMode }))
  }

  const handlePeek = () => {
    setSubmittedAction(true)
    setSubmittedPush(false)
    setTouched((prev) => ({ ...prev, stack: true }))
    if (stackValidation.error || !stackValidation.values) {
      return
    }
    startUserRun(peekSteps(stackValidation.values, { mode: stepMode }))
  }

  const handleCheck = () => {
    setSubmittedAction(true)
    setSubmittedPush(false)
    setTouched((prev) => ({ ...prev, stack: true }))
    if (stackValidation.error || !stackValidation.values) {
      return
    }
    const steps =
      topicId === 'is-empty'
        ? isEmptySteps(stackValidation.values, { mode: stepMode })
        : isFullSteps(stackValidation.values, { mode: stepMode })
    startUserRun(steps)
  }

  const handleResetStack = () => {
    simulation.pause()
    setStackText('')
    setTouched({ stack: false, value: false })
    setSubmittedPush(false)
    setSubmittedAction(false)
    setRun({
      id: `reset-${Date.now()}`,
      type: 'idle',
      steps: [
        {
          array: [],
          size: 0,
          top: -1,
          capacity: STACK_CAPACITY,
          highlights: {},
          labels: {},
          statusTag: null,
          note: 'Stack reset to empty (top = -1).',
          line: null,
        },
      ],
      autoPlay: false,
    })
  }

  const currentNote = simulation.step?.note ?? ''
  const controlsDisabled = phase === 'demo' || simulation.isPlaying

  return (
    <WorkspaceLayout
      tabs={
        <SegmentedTabs
          idPrefix={`stack-${meta.groupId}`}
          label={`${group?.title ?? 'Stack'} topics`}
          size="sm"
          value={topicId}
          onChange={handleGroupTabChange}
          options={groupTabs}
        />
      }
      phaseTag={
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
      }
      stage={
        <div className="stage-grid-paper min-h-[240px] px-gutter-md sm:px-gutter-lg py-gutter-md flex flex-col items-center justify-between gap-gutter-md">
          <div className="w-full flex-1 flex items-center justify-center">
            <StackVisualizer
              step={simulation.step}
              showArraySlots={topicId === 'using-array'}
            />
          </div>

          <div
            aria-live={simulation.isPlaying ? 'off' : 'polite'}
            className="w-full max-w-[68ch] rounded bg-white/90 border border-ink/15 px-gutter-md py-gutter-sm text-center font-body text-body-md text-ink"
          >
            {currentNote}
          </div>
        </div>
      }
      controls={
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
      }
      input={
        <StackInput
          topicId={topicId}
          stackText={stackText}
          onStackTextChange={handleStackTextChange}
          stackError={showStackError ? stackValidation.error : ''}
          valueText={valueText}
          onValueTextChange={handleValueTextChange}
          valueError={showValueError ? valueValidation.error : ''}
          disabled={controlsDisabled}
          onPush={handlePush}
          onPop={handlePop}
          onPeek={handlePeek}
          onCheck={handleCheck}
          onResetStack={handleResetStack}
          onPreviewAction={setPreviewLineKey}
        />
      }
      codePanel={
        <CodePanel
          topic="stack"
          operation={topicId}
          activeLine={simulation.step?.line}
          focusKey={previewLineKey}
        />
      }
      quiz={
        quizUnlocked ? (
          <div className="flex flex-col gap-gutter-md pt-gutter-xs border-t border-ink/12">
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
                title={meta.label}
                questions={STACK_QUIZ[topicId] ?? []}
              />
            ) : null}
          </div>
        ) : null
      }
    />
  )
}
