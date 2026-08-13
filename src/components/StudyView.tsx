import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  List,
  X,
} from 'lucide-react'
import type { Difficulty, FlashcardQuestion } from '../types'
import { BifoldCard } from './BifoldCard'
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

  const questionPanel = (
    <div className="flex h-full min-h-[420px] flex-col p-6 md:min-h-[520px] md:p-8">
      <div className="mb-5 flex items-center justify-between gap-4">
        <DifficultyBadge difficulty={question.difficulty} />
        <span className="text-sm text-paper-subtle">Q{question.id}</span>
      </div>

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
          onClick={() => setAnswerVisible(true)}
          className="mt-8 w-fit cursor-pointer rounded-sm bg-paper-text px-5 py-2.5 text-sm font-semibold text-paper transition-opacity duration-150 hover:opacity-90"
        >
          Reveal Answer
        </button>
      )}

      <div className="mt-auto flex items-center justify-between gap-4 pt-8">
        <button
          type="button"
          onClick={handlePrev}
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
          onClick={handleNext}
          disabled={activeIndex >= total - 1}
          className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-paper-border px-4 py-2.5 text-sm font-semibold text-paper-muted transition-colors duration-150 hover:border-paper-border-strong hover:text-paper-text disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-svh flex-col bg-bg">
      <header className="flex shrink-0 items-center justify-between gap-4 px-4 py-4 md:px-8">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to grid
        </button>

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

        <div className="hidden md:block md:w-[88px]" aria-hidden="true" />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-8 md:px-8">
        <div className="bifold-stage w-full max-w-6xl">
          <div className="hidden md:block">
            <BifoldCard
              left={questionPanel}
              right={
                <QuestionSidebar
                  variant="paper"
                  questionsByDifficulty={questionsByDifficulty}
                  activeQuestionId={question.id}
                  onSelect={handleSelect}
                />
              }
            />
          </div>

          <div className="md:hidden">
            <div className="bifold bifold--full bifold--single rounded-lg bg-paper shadow-paper-lg">
              {questionPanel}
            </div>
          </div>
        </div>
      </main>

      <div
        id="question-sidebar-drawer"
        className={`fixed inset-y-0 right-0 z-30 w-[min(100vw,320px)] transform transition-transform duration-300 ease-in-out md:hidden ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full shadow-paper-lg">
          <QuestionSidebar
            variant="paper"
            questionsByDifficulty={questionsByDifficulty}
            activeQuestionId={question.id}
            onSelect={handleSelect}
          />
        </div>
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
