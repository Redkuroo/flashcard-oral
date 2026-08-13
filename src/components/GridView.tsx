import { Shuffle } from 'lucide-react'
import type { FlashcardQuestion } from '../types'
import { FlashcardTile } from './FlashcardTile'

interface GridViewProps {
  questions: FlashcardQuestion[]
  visitedIds: Set<number>
  onOpen: (index: number) => void
  onShuffle: () => void
}

export function GridView({
  questions,
  visitedIds,
  onOpen,
  onShuffle,
}: GridViewProps) {
  return (
    <div className="min-h-svh bg-bg">
      <header className="mx-auto flex max-w-content items-center justify-between px-6 py-6">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-text md:text-3xl">
            Flashcard Oral
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            {questions.length} questions · randomized order
          </p>
        </div>
        <button
          type="button"
          onClick={onShuffle}
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border px-4 py-2.5 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Shuffle
        </button>
      </header>

      <main className="mx-auto max-w-content px-6 pb-10">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-9">
          {questions.map((question, index) => (
            <FlashcardTile
              key={question.id}
              displayNumber={index + 1}
              visited={visitedIds.has(question.id)}
              onOpen={() => onOpen(index)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
