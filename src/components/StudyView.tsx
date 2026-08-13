import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  List,
  X,
} from 'lucide-react'
import type { Difficulty, FlashcardQuestion } from '../types'
import { DifficultyBadge } from './DifficultyBadge'
import { QuestionSidebar } from './QuestionSidebar'

interface StudyViewProps {
  question: FlashcardQuestion
  activeIndex: number
  total: number
  questionsByDifficulty: Record<Difficulty, FlashcardQuestion[]>
  sidebarOpen: boolean
  onSidebarOpenChange: (open: boolean) => void
  onClose: () => void
  onSelectQuestion: (id: number) => void
  onPrev: () => void
  onNext: () => void
}

export function StudyView({
  question,
  activeIndex,
  total,
  questionsByDifficulty,
  sidebarOpen,
  onSidebarOpenChange,
  onClose,
  onSelectQuestion,
  onPrev,
  onNext,
}: StudyViewProps) {
  const [answerVisible, setAnswerVisible] = useState(false)

  useEffect(() => {
    setAnswerVisible(false)
  }, [question.id])

  const handleSelect = (id: number) => {
    setAnswerVisible(false)
    onSelectQuestion(id)
  }

  const handlePrev = () => {
    setAnswerVisible(false)
    onPrev()
  }

  const handleNext = () => {
    setAnswerVisible(false)
    onNext()
  }

  return (
    <div className="flex min-h-svh bg-bg">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-border px-4 py-4 md:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to grid
          </button>

          <p className="text-sm text-text-muted">
            {activeIndex + 1} / {total}
          </p>

          <button
            type="button"
            onClick={() => onSidebarOpenChange(!sidebarOpen)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text md:hidden"
            aria-expanded={sidebarOpen}
            aria-controls="question-sidebar-drawer"
          >
            {sidebarOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <List className="h-4 w-4" aria-hidden="true" />
            )}
            List
          </button>

          <div className="hidden w-[88px] md:block" aria-hidden="true" />
        </header>

        <main className="flex flex-1 items-start justify-center px-4 py-8 md:px-8">
          <article className="w-full max-w-3xl rounded-2xl border border-border bg-surface p-6 shadow-md md:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <DifficultyBadge difficulty={question.difficulty} />
              <span className="text-sm text-text-subtle">Q{question.id}</span>
            </div>

            <h1 className="font-heading text-2xl font-medium leading-snug text-text md:text-[1.75rem]">
              {question.question}
            </h1>

            {answerVisible ? (
              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-text-muted">
                  Answer
                </p>
                <p className="font-body text-base leading-relaxed text-text-muted md:text-lg">
                  {question.answer}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAnswerVisible(true)}
                className="mt-8 cursor-pointer rounded-sm bg-text px-5 py-2.5 text-sm font-semibold text-bg transition-opacity duration-150 hover:opacity-90"
              >
                Reveal Answer
              </button>
            )}

            <div className="mt-10 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIndex === 0}
                className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-border px-4 py-2.5 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Prev
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIndex >= total - 1}
                className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-border px-4 py-2.5 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </main>
      </div>

      <div
        id="question-sidebar-drawer"
        className={`fixed inset-y-0 right-0 z-30 w-[min(100vw,320px)] transform transition-transform duration-300 ease-in-out md:static md:z-auto md:w-sidebar md:translate-x-0 md:border-l md:border-border ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'
        }`}
      >
        <QuestionSidebar
          questionsByDifficulty={questionsByDifficulty}
          activeQuestionId={question.id}
          onSelect={handleSelect}
        />
      </div>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close question list"
          onClick={() => onSidebarOpenChange(false)}
          className="fixed inset-0 z-20 cursor-pointer bg-overlay md:hidden"
        />
      )}
    </div>
  )
}
