import { Link } from 'react-router-dom'
import { playBonusTapSound, playTapSound } from '../lib/playTapSound'
import type { FlashcardQuestion } from '../types'
import { FlashcardTile } from './FlashcardTile'

interface GridViewProps {
  questions: FlashcardQuestion[]
  visitedIds: Set<number>
}

export function GridView({ questions, visitedIds }: GridViewProps) {
  return (
    <main className="px-4 py-6 md:px-6 md:pb-10">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {questions.map((question) => (
          <Link
            key={question.id}
            to={`/question/${question.id}`}
            className="block"
            onClick={() =>
              question.bonus ? playBonusTapSound() : playTapSound()
            }
          >
            <FlashcardTile
              displayNumber={question.id}
              visited={visitedIds.has(question.id)}
            />
          </Link>
        ))}
      </div>
    </main>
  )
}
