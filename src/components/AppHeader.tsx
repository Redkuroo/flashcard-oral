import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { groupRegularByDifficulty } from '../data/buildQuestionSet'
import { QUESTION_SET_LABELS } from '../data/questionSets'
import { useQuestionSet } from '../context/QuestionSetContext'
import { useVisited } from '../context/VisitedContext'
import type { Difficulty, QuestionSetId } from '../types'

const stats: { key: Difficulty; label: string; colorClass: string }[] = [
  { key: 'easy', label: 'Easy', colorClass: 'text-easy' },
  { key: 'medium', label: 'Medium', colorClass: 'text-medium' },
  { key: 'hard', label: 'Hard', colorClass: 'text-hard' },
]

export function AppHeader() {
  const navigate = useNavigate()
  const { questionSetId, setQuestionSetId, questions } = useQuestionSet()
  const { visitedIds } = useVisited()

  const questionsByDifficulty = useMemo(
    () => groupRegularByDifficulty(questions),
    [questions],
  )
  const bonusQuestions = useMemo(
    () => questions.filter((q) => q.bonus),
    [questions],
  )
  const bonusOpened = bonusQuestions.filter((q) => visitedIds.has(q.id)).length

  const switchSet = (setId: QuestionSetId) => {
    if (setId === questionSetId) return
    setQuestionSetId(setId)
    navigate('/')
  }

  return (
    <header className="shrink-0 border-b border-border px-4 py-4 md:px-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <h1 className="font-heading text-xl font-semibold tracking-tight text-text md:text-2xl">
            Flashcard Oral
          </h1>

          <div
            className="inline-flex rounded-sm border border-border p-1"
            role="group"
            aria-label="Question set"
          >
            {(['WS', 'CC104'] as QuestionSetId[]).map((setId) => (
              <button
                key={setId}
                type="button"
                onClick={() => switchSet(setId)}
                className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-150 ${
                  questionSetId === setId
                    ? 'bg-text text-bg'
                    : 'text-text-muted hover:text-text'
                }`}
              >
                {QUESTION_SET_LABELS[setId]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {stats.map(({ key, label, colorClass }) => {
            const total = questionsByDifficulty[key].length
            const opened = questionsByDifficulty[key].filter((q) =>
              visitedIds.has(q.id),
            ).length

            return (
              <p key={key} className="tabular-nums">
                <span className={`font-semibold ${colorClass}`}>{label}</span>
                <span className="ml-1.5 text-text-muted">
                  {opened}/{total}
                </span>
              </p>
            )
          })}
          <p className="tabular-nums">
            <span className="font-semibold text-bonus">Bonus</span>
            <span className="ml-1.5 text-text-muted">
              {bonusOpened}/{bonusQuestions.length}
            </span>
          </p>
        </div>
      </div>
    </header>
  )
}
