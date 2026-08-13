import { useEffect, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useVisited } from '../context/VisitedContext'
import type { FlashcardQuestion } from '../types'
import { BonusBadge } from './BonusBadge'
import { DifficultyBadge } from './DifficultyBadge'

interface StudyViewProps {
  question: FlashcardQuestion
  activeIndex: number
  total: number
  onPrev: () => void
  onNext: () => void
  backTo: ReactNode
}

export function StudyView({
  question,
  activeIndex,
  total,
  onPrev,
  onNext,
  backTo,
}: StudyViewProps) {
  const { markAnswered } = useVisited()
  const [answerVisible, setAnswerVisible] = useState(false)
  const isBonus = question.bonus === true

  useEffect(() => {
    setAnswerVisible(false)
  }, [question.id])

  useEffect(() => {
    if (isBonus) {
      markAnswered(question.id)
    }
  }, [isBonus, markAnswered, question.id])

  const revealAnswer = () => {
    setAnswerVisible(true)
    markAnswered(question.id)
  }

  return (
    <div className="flex min-h-svh flex-col md:min-h-0">
      <header className="flex shrink-0 items-center gap-4 px-4 py-4 md:px-6">
        {backTo}
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-8 md:px-6">
        <div className="bifold-stage w-full max-w-3xl">
          <div className="bifold bifold--full bifold--single rounded-lg bg-paper shadow-paper-lg">
            <div className="flex min-h-[420px] flex-col p-6 md:min-h-[520px] md:p-8">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {isBonus ? (
                  <BonusBadge />
                ) : (
                  <>
                    <DifficultyBadge difficulty={question.difficulty} />
                    <span className="ml-auto text-sm text-paper-subtle">
                      Q{question.id}
                    </span>
                  </>
                )}
              </div>

              {isBonus ? (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <p className="font-heading text-2xl font-semibold leading-snug text-bonus md:text-3xl">
                    {question.question}
                  </p>
                  <p className="mt-4 text-sm text-paper-muted">
                    No question here — just luck.
                  </p>
                </div>
              ) : (
                <>
                  <h1 className="font-heading text-xl font-medium leading-snug text-paper-text md:text-2xl">
                    {question.question}
                  </h1>

                  {answerVisible ? (
                    <div className="mt-6 border-t border-paper-border pt-6">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-paper-muted">
                        Answer
                      </p>
                      <p className="font-body text-base leading-relaxed text-paper-muted md:text-lg">
                        {question.answer}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={revealAnswer}
                      className="mt-8 w-fit cursor-pointer rounded-sm bg-paper-text px-5 py-2.5 text-sm font-semibold text-paper transition-opacity duration-150 hover:opacity-90"
                    >
                      Reveal Answer
                    </button>
                  )}
                </>
              )}

              <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={activeIndex === 0}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-paper-border px-4 py-2.5 text-sm font-semibold text-paper-muted transition-colors duration-150 hover:border-paper-border-strong hover:text-paper-text disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <span className="text-sm text-paper-subtle">
                  {activeIndex + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={activeIndex >= total - 1}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-paper-border px-4 py-2.5 text-sm font-semibold text-paper-muted transition-colors duration-150 hover:border-paper-border-strong hover:text-paper-text disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
