import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { HelpCircle, Sparkles, UserCheck } from 'lucide-react'
import { LINKED_LIST_QUIZ } from '../../data/linkedListQuiz.js'
import {
  LINKED_LIST_MAX_NODES,
  buildNodes,
  deleteListSteps,
  doublyDemoBuildAndWalkSteps,
  doublyWalkSteps,
  extractListValues,
  insertListSteps,
  reverseListSteps,
  searchListSteps,
  traverseListSteps,
} from '../../engine/linkedListSteps.js'
import { useSimulation } from '../../hooks/useSimulation.js'
import { parseIndexInput, parseValueInput } from '../../utils/arrayValidation.js'
import { getGroup, getItemPath } from '../../utils/catalogUtils.js'
import { parseBoundedIntList } from '../../utils/stackValidation.js'
import { LinkedListVisualizer } from '../../visualizers/LinkedListVisualizer.jsx'
import { CodePanel } from '../simulation/CodePanel.jsx'
import { PlaybackControls } from '../simulation/PlaybackControls.jsx'
import { TopicQuiz } from '../simulation/TopicQuiz.jsx'
import { WorkspaceLayout } from '../simulation/WorkspaceLayout.jsx'
import { Button, SegmentedTabs, Tag } from '../ui'
import { LinkedListInput } from './LinkedListInput.jsx'

const PRESET_LIST = [10, 20, 30]
const PRESET_TEXT = PRESET_LIST.join(', ')

const LL_TOPICS = {
  singly: {
    label: 'Singly Linked List',
    groupId: 'types',
    carryForward: false,
    buildDemo: () => traverseListSteps(PRESET_LIST),
  },
  doubly: {
    label: 'Doubly Linked List',
    groupId: 'types',
    carryForward: false,
    buildDemo: () => doublyDemoBuildAndWalkSteps(PRESET_LIST),
  },
  traversal: {
    label: 'Traversal',
    groupId: 'operations',
    carryForward: false,
    buildDemo: () => traverseListSteps(PRESET_LIST),
  },
  insertion: {
    label: 'Insertion',
    groupId: 'operations',
    carryForward: true,
    defaultMode: 'position',
    defaultPos: '2',
    defaultVal: '25',
    buildDemo: () => insertListSteps(PRESET_LIST, 2, 25),
  },
  deletion: {
    label: 'Deletion',
    groupId: 'operations',
    carryForward: true,
    defaultMode: 'position',
    defaultPos: '1',
    buildDemo: () => deleteListSteps(PRESET_LIST, 1),
  },
  searching: {
    label: 'Searching',
    groupId: 'operations',
    carryForward: false,
    defaultTarget: '30',
    buildDemo: () => searchListSteps(PRESET_LIST, 30),
  },
  reverse: {
    label: 'Reverse',
    groupId: 'operations',
    carryForward: true,
    buildDemo: () => reverseListSteps(PRESET_LIST),
  },
}

function buildDemoRun(topicId) {
  const meta = LL_TOPICS[topicId] ?? LL_TOPICS.singly
  return {
    id: `demo-${Date.now()}`,
    type: 'demo',
    steps: meta.buildDemo(),
    autoPlay: true,
  }
}

export function LinkedListWorkspace({ topicId: propTopicId }) {
  const { item: paramTopicId } = useParams()
  const navigate = useNavigate()
  const topicId = LL_TOPICS[propTopicId]
    ? propTopicId
    : LL_TOPICS[paramTopicId]
      ? paramTopicId
      : 'singly'
  const meta = LL_TOPICS[topicId]

  const group = getGroup('linked-list', meta.groupId)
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

  const [listText, setListText] = useState(PRESET_TEXT)
  const [systemListText, setSystemListText] = useState(null)
  const [mode, setMode] = useState(meta.defaultMode ?? 'position')
  const [positionText, setPositionText] = useState(meta.defaultPos ?? '0')
  const [valueText, setValueText] = useState(meta.defaultVal ?? '')
  const [targetText, setTargetText] = useState(meta.defaultTarget ?? '')
  const [touched, setTouched] = useState({
    list: false,
    position: false,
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
      setQuizUnlocked(true)
      if (meta.carryForward) {
        const nextValues = extractListValues(finalStep.nodes, finalStep.headId)
        const nextText = nextValues.join(', ')
        setListText(nextText)
        setSystemListText(nextText)
        setTouched({ list: false, position: false, value: false, target: false })
        setSubmittedOnce(false)
      }
    }
  }

  const simulation = useSimulation(run.steps, {
    autoPlay: run.autoPlay,
    onReachEnd: handleReachEnd,
  })

  const isSystemList = systemListText !== null && listText === systemListText
  const listValidation = parseBoundedIntList(listText, {
    capacity: isSystemList ? LINKED_LIST_MAX_NODES : 6,
    entityName: isSystemList ? 'Linked list' : 'Starting list',
  })
  const listLength = listValidation.values ? listValidation.values.length : 0

  const needsPosition =
    (topicId === 'insertion' || topicId === 'deletion') && mode === 'position'
  const positionValidation = parseIndexInput(positionText, {
    operation: topicId === 'insertion' ? 'insert' : 'delete',
    arrayLength: listLength,
    required: needsPosition && !(topicId === 'deletion' && listLength === 0),
  })
  const valueValidation = parseValueInput(valueText, {
    required: topicId === 'insertion',
  })
  const targetValidation = parseValueInput(targetText, {
    required: topicId === 'searching',
  })

  const insertCapError =
    topicId === 'insertion' &&
    listValidation.values &&
    listValidation.values.length >= LINKED_LIST_MAX_NODES
      ? `Maximum ${LINKED_LIST_MAX_NODES} nodes reached. Delete a node or reset the list to insert more.`
      : ''

  const effectiveListError = listValidation.error || insertCapError
  const showListError =
    touched.list || submittedOnce || Boolean(insertCapError)
  const showPositionError = touched.position || submittedOnce
  const showValueError = touched.value || submittedOnce
  const showTargetError = touched.target || submittedOnce

  const handleGroupTabChange = (nextId) => {
    if (nextId !== topicId) {
      navigate(getItemPath('linked-list', meta.groupId, nextId))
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

  const handleListTextChange = (nextText) => {
    simulation.pause()
    setListText(nextText)
    setSystemListText(null)
    setTouched((prev) => ({ ...prev, list: true }))
  }

  const handleResetList = () => {
    simulation.pause()
    setListText(PRESET_TEXT)
    setSystemListText(null)
    setMode(meta.defaultMode ?? 'position')
    setPositionText(meta.defaultPos ?? '0')
    setValueText(meta.defaultVal ?? '')
    setTargetText(meta.defaultTarget ?? '')
    setTouched({ list: false, position: false, value: false, target: false })
    setSubmittedOnce(false)
    const nodes = buildNodes(PRESET_LIST, { doubly: topicId === 'doubly' })
    setRun({
      id: `reset-${Date.now()}`,
      type: 'idle',
      steps: [
        {
          nodes,
          headId: nodes[0]?.id ?? null,
          tailId: nodes.at(-1)?.id ?? null,
          doubly: topicId === 'doubly',
          pointers: {},
          highlights: {},
          statusTag: null,
          note: `List restored to preset [${PRESET_TEXT}].`,
          line: null,
        },
      ],
      autoPlay: false,
    })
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

  const handleRunPrimary = () => {
    setSubmittedOnce(true)
    setTouched({ list: true, position: true, value: true, target: true })

    if (
      effectiveListError ||
      !listValidation.values ||
      positionValidation.error ||
      valueValidation.error ||
      targetValidation.error
    ) {
      return
    }

    const vals = listValidation.values

    if (topicId === 'singly' || topicId === 'traversal') {
      startUserRun(traverseListSteps(vals))
    } else if (topicId === 'insertion') {
      const idx =
        mode === 'head'
          ? 0
          : mode === 'tail'
            ? vals.length
            : positionValidation.value
      startUserRun(insertListSteps(vals, idx, valueValidation.value))
    } else if (topicId === 'deletion') {
      const idx =
        vals.length === 0
          ? 0
          : mode === 'head'
            ? 0
            : mode === 'tail'
              ? vals.length - 1
              : positionValidation.value
      startUserRun(deleteListSteps(vals, idx))
    } else if (topicId === 'searching') {
      startUserRun(searchListSteps(vals, targetValidation.value))
    } else if (topicId === 'reverse') {
      startUserRun(reverseListSteps(vals))
    }
  }

  const handleWalkDoubly = (direction) => {
    setSubmittedOnce(true)
    setTouched((prev) => ({ ...prev, list: true }))
    if (effectiveListError || !listValidation.values) return
    startUserRun(doublyWalkSteps(listValidation.values, direction))
  }

  const currentNote = simulation.step?.note ?? ''
  const controlsDisabled = phase === 'demo' || simulation.isPlaying

  return (
    <WorkspaceLayout
      tabs={
        <SegmentedTabs
          idPrefix={`ll-${meta.groupId}`}
          label={`${group?.title ?? 'Linked List'} topics`}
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
            <LinkedListVisualizer step={simulation.step} />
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
        <LinkedListInput
          topicId={topicId}
          listText={listText}
          onListTextChange={handleListTextChange}
          listError={showListError ? effectiveListError : ''}
          mode={mode}
          onModeChange={(nextMode) => {
            simulation.pause()
            setMode(nextMode)
          }}
          positionText={positionText}
          onPositionTextChange={(nextPos) => {
            simulation.pause()
            setPositionText(nextPos)
            setTouched((prev) => ({ ...prev, position: true }))
          }}
          positionError={showPositionError ? positionValidation.error : ''}
          valueText={valueText}
          onValueTextChange={(nextVal) => {
            simulation.pause()
            setValueText(nextVal)
            setTouched((prev) => ({ ...prev, value: true }))
          }}
          valueError={showValueError ? valueValidation.error : ''}
          targetText={targetText}
          onTargetTextChange={(nextTarget) => {
            simulation.pause()
            setTargetText(nextTarget)
            setTouched((prev) => ({ ...prev, target: true }))
          }}
          targetError={showTargetError ? targetValidation.error : ''}
          disabled={controlsDisabled}
          onRunPrimary={handleRunPrimary}
          onWalkForward={() => handleWalkDoubly('forward')}
          onWalkBackward={() => handleWalkDoubly('backward')}
          onResetList={handleResetList}
          onPreviewAction={setPreviewLineKey}
        />
      }
      codePanel={
        <CodePanel
          topic="linkedList"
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
                questions={LINKED_LIST_QUIZ[topicId] ?? []}
              />
            ) : null}
          </div>
        ) : null
      }
    />
  )
}
