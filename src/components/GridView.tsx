import { Link } from 'react-router-dom'
import type { FlashcardQuestion } from '../types'
import { FlashcardTile } from './FlashcardTile'

interface GridViewProps {
  questions: FlashcardQuestion[]
  visitedIds: Set<number>
}

export function GridView({ questions, visitedIds }: GridViewProps) {
  return (
    <div className="min-h-svh md:min-h-0">
      <header className="px-6 py-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-text md:text-3xl">
          Flashcard Oral
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          {questions.length} questions · numbered 1–{questions.length}
        </p>
      </header>

      <main className="px-6 pb-10">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {questions.map((question) => (
            <Link
              key={question.id}
              to={`/question/${question.id}`}
              className="block"
            >
              <FlashcardTile
                displayNumber={question.id}
                visited={visitedIds.has(question.id)}
              />
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
