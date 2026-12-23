import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, HelpCircle, Sparkles, UserCheck } from 'lucide-react'
import { QUEUE_QUIZ } from '../../data/queueQuiz.js'
import {
  QUEUE_CAPACITY,
  circularDequeueSteps,
  circularEnqueueSteps,
  createCircularQueueState,
  createLinearQueueState,
  createStdQueueState,
  getCircularQueueValues,
  getLinearQueueValues,
  getStdQueueValues,
  linearDequeueSteps,
  linearEnqueueSteps,
  linearIsEmptySteps,
  linearIsFullSteps,
  linearPeekFrontSteps,
  queueSequenceSteps,
  stdQueueDequeueSteps,
  stdQueueEnqueueSteps,
  stdQueueIsEmptySteps,
  stdQueueIsFullSteps,
  stdQueuePeekFrontSteps,
} from '../../engine/queueSteps.js'
import { useSimulation } from '../../hooks/useSimulation.js'
import { parseValueInput } from '../../utils/arrayValidation.js'
import { getGroup, getItemPath } from '../../utils/catalogUtils.js'
import { parseBoundedIntList } from '../../utils/stackValidation.js'
import { QueueVisualizer } from '../../visualizers/QueueVisualizer.jsx'
import { CodePanel } from '../simulation/CodePanel.jsx'
import { PlaybackControls } from '../simulation/PlaybackControls.jsx'
import { TopicQuiz } from '../simulation/TopicQuiz.jsx'
import { WorkspaceLayout } from '../simulation/WorkspaceLayout.jsx'
import { Button, SegmentedTabs, Tag } from '../ui'
import { QueueInput } from './QueueInput.jsx'

const QUEUE_TOPICS = {
  'enqueue-dequeue': {
    label: 'Enqueue & Dequeue',
    groupId: 'operations',
    circular: false,
    mode: 'std',
    initialValues: [20],
    defaultValue: '30',
    buildDemo: () =>
      queueSequenceSteps(
        [],
        [
          { type: 'enqueue', value: 10 },
          { type: 'enqueue', value: 20 },
          { type: 'dequeue' },
        ],
        { mode: 'std' },
      ),
  },
  'peek-front': {
    label: 'Peek Front',
    groupId: 'operations',
    circular: false,
    mode: 'std',
    initialValues: [10, 20, 30],
    defaultValue: '',
    buildDemo: () => stdQueuePeekFrontSteps([10, 20, 30]),
  },
  'is-empty': {
    label: 'Is Empty',
    groupId: 'operations',
    circular: false,
    mode: 'std',
    initialValues: [],
    defaultValue: '',
    buildDemo: () =>
      queueSequenceSteps(
        [],
        [
          { type: 'isEmpty', queue: [10] },
          { type: 'isEmpty', queue: [] },
        ],
        { mode: 'std' },
      ),
  },
  'is-full': {
    label: 'Is Full',
    groupId: 'operations',
    circular: false,
    mode: 'std',
    initialValues: [1, 2, 3, 4, 5],
    defaultValue: '',
    buildDemo: () =>
      queueSequenceSteps(
        [],
        [
          { type: 'isFull', queue: [1, 2, 3, 4] },
          { type: 'isFull', queue: [1, 2, 3, 4, 5] },
        ],
        { mode: 'std' },
      ),
  },
  'single-ended': {
    label: 'Single-Ended',
    groupId: 'types',
    circular: false,
    mode: 'std',
    initialValues: [30],
    defaultValue: '40',
    buildDemo: () =>
      queueSequenceSteps(
        [],
        [
          { type: 'enqueue', value: 10 },
          { type: 'enqueue', value: 20 },
          { type: 'enqueue', value: 30 },
          { type: 'dequeue' },
          { type: 'dequeue' },
        ],
        { mode: 'std' },
      ),
  },
  circular: {
    label: 'Circular',
    groupId: 'types',
    circular: true,
    mode: 'manual',
    initialValues: [30, 40, 50, 60, 70],
    defaultValue: '80',
    buildDemo: () =>
      queueSequenceSteps(
        createCircularQueueState([10, 20, 30, 40]),
        [
          { type: 'enqueue', value: 50 },
          { type: 'dequeue' },
          { type: 'dequeue' },
          { type: 'enqueue', value: 60 },
          { type: 'enqueue', value: 70 },
        ],
        { circular: true },
      ),
  },
  'using-array': {
    label: 'Using Array',
    groupId: 'implementation',
    circular: false,
    mode: 'manual',
    initialValues: [20],
    defaultValue: '30',
    buildDemo: () =>
      queueSequenceSteps([], [
        { type: 'enqueue', value: 10 },
        { type: 'enqueue', value: 20 },
        { type: 'peek' },
        { type: 'dequeue' },
      ]),
  },
}

function buildDemoRun(topicId) {
  const meta = QUEUE_TOPICS[topicId] ?? QUEUE_TOPICS['enqueue-dequeue']
  const steps = meta.buildDemo()
  return {
    id: `demo-${Date.now()}`,
    type: 'demo',
    steps,
    autoPlay: true,
  }
}

export function QueueWorkspace({ topicId: propTopicId }) {
  const { item: paramTopicId } = useParams()
  const navigate = useNavigate()
  const topicId = QUEUE_TOPICS[propTopicId]
    ? propTopicId
    : QUEUE_TOPICS[paramTopicId]
      ? paramTopicId
      : 'enqueue-dequeue'
  const meta = QUEUE_TOPICS[topicId]

  const group = getGroup('queue', meta.groupId)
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

  const isStd = !meta.circular && meta.mode === 'std'
  const readValuesFromState = (state) => {
    if (meta.circular) return getCircularQueueValues(state)
    if (isStd) return getStdQueueValues(state)
    return getLinearQueueValues(state)
  }

  const [queueState, setQueueState] = useState(() => {
    const demoSteps = run.steps
    if (demoSteps.length > 0 && demoSteps.at(-1).state) {
      return demoSteps.at(-1).state
    }
    if (meta.circular) return createCircularQueueState(meta.initialValues)
    if (isStd) return createStdQueueState(meta.initialValues)
    return createLinearQueueState(meta.initialValues)
  })
  const [userEditedQueue, setUserEditedQueue] = useState(false)
  const [queueText, setQueueText] = useState(meta.initialValues.join(', '))
  const [valueText, setValueText] = useState(meta.defaultValue)
  const [touched, setTouched] = useState({ queue: false, value: false })
  const [submittedEnqueue, setSubmittedEnqueue] = useState(false)
  const [submittedAction, setSubmittedAction] = useState(false)

  const handleReachEnd = (finalStep) => {
    if (run.type === 'demo') {
      setPhase('user')
      if (finalStep?.state) {
        setQueueState(finalStep.state)
        setQueueText(readValuesFromState(finalStep.state).join(', '))
        setUserEditedQueue(false)
      }
      return
    }

    if (run.type === 'user' && finalStep && appliedRunId !== run.id) {
      setAppliedRunId(run.id)
      setQuizUnlocked(true)
      if (finalStep.state) {
        setQueueState(finalStep.state)
        setQueueText(readValuesFromState(finalStep.state).join(', '))
        setUserEditedQueue(false)
      }
      setTouched({ queue: false, value: false })
      setSubmittedEnqueue(false)
      setSubmittedAction(false)
    }
  }

  const simulation = useSimulation(run.steps, {
    autoPlay: run.autoPlay,
    onReachEnd: handleReachEnd,
  })

  const queueValidation = parseBoundedIntList(queueText, {
    capacity: QUEUE_CAPACITY,
    entityName: 'Queue',
  })
  const valueValidation = parseValueInput(valueText, { required: true })

  const showQueueError = touched.queue || submittedAction || submittedEnqueue
  const showValueError = touched.value || submittedEnqueue

  const getActiveQueueState = () => {
    if (!userEditedQueue && queueState) {
      return queueState
    }
    const vals = queueValidation.values ?? []
    if (meta.circular) return createCircularQueueState(vals, QUEUE_CAPACITY)
    if (isStd) return createStdQueueState(vals, QUEUE_CAPACITY)
    return createLinearQueueState(vals, QUEUE_CAPACITY)
  }

  const handleGroupTabChange = (nextId) => {
    if (nextId !== topicId) {
      navigate(getItemPath('queue', meta.groupId, nextId))
    }
  }

  const handleSkipDemo = () => {
    const lastStep = run.steps.at(-1)
    simulation.jumpTo(Math.max(0, run.steps.length - 1))
    setPhase('user')
    if (lastStep?.state) {
      setQueueState(lastStep.state)
      setQueueText(readValuesFromState(lastStep.state).join(', '))
      setUserEditedQueue(false)
    }
  }

  const handleReplayDemo = () => {
    setPhase('demo')
    setRun(buildDemoRun(topicId))
  }

  const handleQueueTextChange = (nextText) => {
    simulation.pause()
    setQueueText(nextText)
    setUserEditedQueue(true)
    setTouched((prev) => ({ ...prev, queue: true }))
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

  const handleEnqueue = () => {
    setSubmittedAction(true)
    setSubmittedEnqueue(true)
    setTouched({ queue: true, value: true })
    if (
      queueValidation.error ||
      !queueValidation.values ||
      valueValidation.error
    ) {
      return
    }
    const state = getActiveQueueState()
    const steps = meta.circular
      ? circularEnqueueSteps(state, valueValidation.value)
      : isStd
        ? stdQueueEnqueueSteps(state, valueValidation.value)
        : linearEnqueueSteps(state, valueValidation.value)
    startUserRun(steps)
  }

  const handleDequeue = () => {
    setSubmittedAction(true)
    setSubmittedEnqueue(false)
    setTouched((prev) => ({ ...prev, queue: true }))
    if (queueValidation.error || !queueValidation.values) {
      return
    }
    const state = getActiveQueueState()
    const steps = meta.circular
      ? circularDequeueSteps(state)
      : isStd
        ? stdQueueDequeueSteps(state)
        : linearDequeueSteps(state)
    startUserRun(steps)
  }

  const handlePeek = () => {
    setSubmittedAction(true)
    setSubmittedEnqueue(false)
    setTouched((prev) => ({ ...prev, queue: true }))
    if (queueValidation.error || !queueValidation.values) {
      return
    }
    const state = getActiveQueueState()
    startUserRun(
      isStd ? stdQueuePeekFrontSteps(state) : linearPeekFrontSteps(state),
    )
  }

  const handleCheck = () => {
    setSubmittedAction(true)
    setSubmittedEnqueue(false)
    setTouched((prev) => ({ ...prev, queue: true }))
    if (queueValidation.error || !queueValidation.values) {
      return
    }
    const state = getActiveQueueState()
    const steps = isStd
      ? topicId === 'is-empty'
        ? stdQueueIsEmptySteps(state)
        : stdQueueIsFullSteps(state)
      : topicId === 'is-empty'
        ? linearIsEmptySteps(state)
        : linearIsFullSteps(state)
    startUserRun(steps)
  }

  const handleResetQueue = () => {
    simulation.pause()
    const emptyState = meta.circular
      ? createCircularQueueState([], QUEUE_CAPACITY)
      : isStd
        ? createStdQueueState([], QUEUE_CAPACITY)
        : createLinearQueueState([], QUEUE_CAPACITY)
    setQueueState(emptyState)
    setUserEditedQueue(false)
    setQueueText('')
    setTouched({ queue: false, value: false })
    setSubmittedEnqueue(false)
    setSubmittedAction(false)
    setRun({
      id: `reset-${Date.now()}`,
      type: 'idle',
      steps: [
        {
          array: emptyState.data,
          size: 0,
          front: 0,
          rear: -1,
          count: 0,
          capacity: QUEUE_CAPACITY,
          isCircular: meta.circular,
          isStdQueue: isStd,
          highlights: {},
          labels: {},
          statusTag: null,
          note: meta.circular
            ? 'Circular queue reset to empty (front = 0, count = 0).'
            : isStd
              ? 'Queue reset to empty (size = 0).'
              : 'Queue reset to empty (front = 0, rear = -1).',
          line: null,
          state: emptyState,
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
          idPrefix={`queue-${meta.groupId}`}
          label={`${group?.title ?? 'Queue'} topics`}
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
        <div className="stage-grid-paper min-h-[220px] sm:min-h-[240px] px-gutter-md sm:px-gutter-lg py-gutter-md flex flex-col items-center justify-between gap-gutter-md">
          <div className="w-full flex-1 flex items-center justify-center">
            <QueueVisualizer
              step={simulation.step}
              showArrayIndices={topicId === 'using-array'}
            />
          </div>

          <div
            aria-live={simulation.isPlaying ? 'off' : 'polite'}
            className="w-full max-w-[68ch] rounded bg-white/90 border border-ink/15 px-gutter-md py-gutter-sm text-center font-body text-body-md text-ink flex flex-col items-center gap-1.5"
          >
            <span>{currentNote}</span>
            {simulation.step?.showCircularLink && !meta.circular ? (
              <Link
                to="/visualize/queue/types/circular"
                className="glass-interactive rounded-full px-2.5 py-1 inline-flex items-center gap-1 font-label text-label-md text-cobalt-text"
              >
                <span>See how Circular Queue reuses front slots</span>
                <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            ) : null}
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
        <QueueInput
          topicId={topicId}
          queueText={queueText}
          onQueueTextChange={handleQueueTextChange}
          queueError={showQueueError ? queueValidation.error : ''}
          valueText={valueText}
          onValueTextChange={handleValueTextChange}
          valueError={showValueError ? valueValidation.error : ''}
          disabled={controlsDisabled}
          onEnqueue={handleEnqueue}
          onDequeue={handleDequeue}
          onPeek={handlePeek}
          onCheck={handleCheck}
          onResetQueue={handleResetQueue}
          onPreviewAction={setPreviewLineKey}
        />
      }
      codePanel={
        <CodePanel
          topic="queue"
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
                questions={QUEUE_QUIZ[topicId] ?? []}
              />
            ) : null}
          </div>
        ) : null
      }
    />
  )
}
