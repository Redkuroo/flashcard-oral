import type { FlashcardQuestion } from '../types'
import { FlashcardTile } from './FlashcardTile'

interface GridViewProps {
  questions: FlashcardQuestion[]
  visitedIds: Set<number>
  onOpen: (index: number) => void
}

export function GridView({ questions, visitedIds, onOpen }: GridViewProps) {
  return (
    <div className="min-h-svh bg-bg">
      <header className="mx-auto max-w-content px-6 py-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-text md:text-3xl">
          Flashcard Oral
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          {questions.length} questions · numbered 1–{questions.length}
        </p>
      </header>

      <main className="mx-auto max-w-content px-6 pb-10">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-9">
          {questions.map((question, index) => (
            <FlashcardTile
              key={question.id}
              displayNumber={question.id}
              visited={visitedIds.has(question.id)}
              onOpen={() => onOpen(index)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
