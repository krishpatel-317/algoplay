import { useState } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Button, Tag } from '../ui'

export function TopicQuiz({ title, questions = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  if (questions.length === 0) return null

  const handleRestart = () => {
    setCurrentIndex(0)
    setSelectedOptionId(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <section
        aria-label={`${title} quiz results`}
        className="surface-inner p-gutter-md flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-headline text-headline-sm text-ink">
            {title} Quiz Complete
          </h3>
          <Tag
            tone={score === questions.length ? 'emerald' : 'cobalt'}
            size="md"
          >
            Score: {score} / {questions.length}
          </Tag>
        </div>

        <p className="font-body text-body-md text-muted">
          {score === questions.length
            ? 'Perfect score. You have a solid grasp of how this operation works.'
            : `You got ${score} out of ${questions.length} right. Review the steps above or try again.`}
        </p>

        <div>
          <Button
            variant="secondary"
            onClick={handleRestart}
            icon={<RotateCcw size={15} strokeWidth={1.75} />}
          >
            Try again
          </Button>
        </div>
      </section>
    )
  }

  const question = questions[currentIndex]
  const hasAnswered = selectedOptionId !== null
  const isCorrect = selectedOptionId === question.answerId

  const handleSelect = (optionId) => {
    if (hasAnswered) return
    setSelectedOptionId(optionId)
    if (optionId === question.answerId) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setFinished(true)
    } else {
      setCurrentIndex((prev) => prev + 1)
      setSelectedOptionId(null)
    }
  }

  return (
    <section
      aria-label={`${title} quick check quiz`}
      className="surface-inner p-gutter-md flex flex-col gap-gutter-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-code text-code-sm text-muted tabular-nums">
          Question {currentIndex + 1} of {questions.length}
        </span>
        <Tag tone="neutral" size="sm">
          Score: {score}
        </Tag>
      </div>

      <h3 className="font-headline text-headline-sm text-ink">
        {question.prompt}
      </h3>

      <div className="flex flex-col gap-gutter-sm">
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id
          const isRightAnswer = option.id === question.answerId

          let optionClass =
            'bg-white border-control-border text-ink'
          if (hasAnswered) {
            if (isRightAnswer) {
              optionClass =
                'bg-emerald-tint border-emerald text-on-emerald-tint'
            } else if (isSelected) {
              optionClass = 'bg-rose-tint border-rose text-on-rose-tint'
            } else {
              optionClass = 'bg-white/60 border-ink/15 text-muted'
            }
          }

          return (
            <button
              key={option.id}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleSelect(option.id)}
              className={`glass-interactive w-full min-h-[44px] px-gutter-md py-gutter-sm rounded border text-left font-body text-body-md flex items-center justify-between gap-gutter-sm cursor-pointer disabled:cursor-default ${optionClass}`}
            >
              <span>{option.text}</span>
              {hasAnswered && isRightAnswer ? (
                <Tag
                  tone="emerald"
                  size="sm"
                  icon={<CheckCircle2 size={12} strokeWidth={1.75} />}
                >
                  Correct
                </Tag>
              ) : null}
              {hasAnswered && isSelected && !isRightAnswer ? (
                <Tag
                  tone="rose"
                  size="sm"
                  icon={<XCircle size={12} strokeWidth={1.75} />}
                >
                  Incorrect
                </Tag>
              ) : null}
            </button>
          )
        })}
      </div>

      {hasAnswered ? (
        <div
          role="status"
          className={`rounded border p-gutter-sm flex flex-col gap-gutter-sm ${
            isCorrect
              ? 'bg-emerald-tint/60 border-emerald/40 text-on-emerald-tint'
              : 'bg-rose-tint/60 border-rose/40 text-on-rose-tint'
          }`}
        >
          <p className="font-body text-body-md">
            <strong className="font-semibold">
              {isCorrect ? 'Correct! ' : 'Not quite. '}
            </strong>
            {question.explanation}
          </p>
          <div>
            <Button
              variant="primary"
              size="sm"
              onClick={handleNext}
              iconRight={<ArrowRight size={14} strokeWidth={1.75} />}
            >
              {currentIndex + 1 >= questions.length
                ? 'See final score'
                : 'Next question'}
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
