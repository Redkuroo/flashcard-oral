import { Link } from 'react-router-dom'
import { useVisited } from '../context/VisitedContext'
import type { Difficulty, FlashcardQuestion } from '../types'

const sections: { key: Difficulty; label: string; headerClass: string }[] = [
  { key: 'easy', label: 'Easy', headerClass: 'text-easy' },
  { key: 'medium', label: 'Medium', headerClass: 'text-medium' },
  { key: 'hard', label: 'Hard', headerClass: 'text-hard' },
]

function truncate(text: string, max = 40) {
  return text.length <= max ? text : `${text.slice(0, max).trim()}…`
}

interface QuestionSidebarProps {
  questionsByDifficulty: Record<Difficulty, FlashcardQuestion[]>
  activeQuestionId: number | null
  routeMode?: boolean
  onSelect?: (id: number) => void
  variant?: 'dark' | 'paper'
  className?: string
}

export function QuestionSidebar({
  questionsByDifficulty,
  activeQuestionId,
  routeMode = false,
  onSelect,
  variant = 'dark',
  className = '',
}: QuestionSidebarProps) {
  const { answeredIds } = useVisited()
  const isPaper = variant === 'paper'

  return (
    <aside
      className={`flex h-full flex-col overflow-hidden ${
        isPaper ? 'bg-paper text-paper-text' : 'bg-surface'
      } ${className}`}
    >
      <div
        className={`px-6 py-4 ${isPaper ? 'border-b border-paper-border' : 'border-b border-border'}`}
      >
        <h2
          className={`font-heading text-sm font-semibold uppercase tracking-[0.12em] ${
            isPaper ? 'text-paper-muted' : 'text-text-muted'
          }`}
        >
          Question List
        </h2>
        <p
          className={`mt-1 text-xs ${isPaper ? 'text-paper-subtle' : 'text-text-subtle'}`}
        >
          Grouped by difficulty
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {sections.map(({ key, label, headerClass }) => (
          <section
            key={key}
            className={`last:border-b-0 ${isPaper ? 'border-b border-paper-border' : 'border-b border-border'}`}
          >
            <h3
              className={`border-b px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] ${headerClass} ${
                isPaper ? 'border-paper-border' : 'border-border'
              }`}
            >
              {label}
            </h3>
            <ul>
              {questionsByDifficulty[key].map((question) => {
                const isActive = question.id === activeQuestionId
                const isAnswered = answeredIds.has(question.id)
                const itemClass = `block w-full cursor-pointer border-l-[3px] px-6 py-2.5 text-left text-sm transition-[background-color,border-color,color] duration-150 ${
                  isActive
                    ? isPaper
                      ? 'border-l-accent-glow bg-paper-warm text-paper-text'
                      : 'border-l-accent-glow bg-surface-raised text-text'
                    : isPaper
                      ? 'border-l-transparent text-paper-muted hover:bg-paper-warm hover:text-paper-text'
                      : 'border-l-transparent text-text-muted hover:bg-surface-raised hover:text-text'
                }`
                const textClass = isAnswered
                  ? 'line-through decoration-text-subtle decoration-1 opacity-50'
                  : ''

                const content = (
                  <>
                    {question.bonus && (
                      <span className="mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-bonus">
                        Bonus
                      </span>
                    )}
                    <span className={`font-semibold ${textClass}`}>
                      Q{question.id}
                    </span>
                    <span
                      className={`ml-2 ${isPaper ? 'text-paper-subtle' : 'text-text-subtle'} ${textClass}`}
                    >
                      {truncate(question.question)}
                    </span>
                  </>
                )

                if (routeMode) {
                  return (
                    <li key={question.id}>
                      <Link to={`/question/${question.id}`} className={itemClass}>
                        {content}
                      </Link>
                    </li>
                  )
                }

                return (
                  <li key={question.id}>
                    <button
                      type="button"
                      onClick={() => onSelect?.(question.id)}
                      className={itemClass}
                    >
                      {content}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </aside>
  )
}
