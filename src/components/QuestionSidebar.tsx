import { Link } from 'react-router-dom'
import { useVisited } from '../context/VisitedContext'
import type { SidebarQuestionGroups } from '../lib/questions'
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
  sidebarQuestions: SidebarQuestionGroups
  activeQuestionId: number | null
  routeMode?: boolean
  onSelect?: (id: number) => void
  variant?: 'dark' | 'paper'
  className?: string
}

function QuestionListItems({
  questions,
  activeQuestionId,
  routeMode,
  onSelect,
  isPaper,
  answeredIds,
}: {
  questions: FlashcardQuestion[]
  activeQuestionId: number | null
  routeMode: boolean
  onSelect?: (id: number) => void
  isPaper: boolean
  answeredIds: Set<number>
}) {
  return (
    <>
      {questions.map((question) => {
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
          <span
            className={`${isPaper ? 'text-paper-subtle' : 'text-text-subtle'} ${textClass}`}
          >
            {question.bonus ? 'Feeling lucky…' : truncate(question.question)}
          </span>
        )

        if (routeMode) {
          return (
            <li key={question.id}>
              <Link
                to={`/question/${question.id}`}
                className={itemClass}
                aria-label={
                  question.bonus
                    ? 'Open bonus card'
                    : truncate(question.question, 80)
                }
              >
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
              aria-label={
                question.bonus
                  ? 'Open bonus card'
                  : truncate(question.question, 80)
              }
            >
              {content}
            </button>
          </li>
        )
      })}
    </>
  )
}

export function QuestionSidebar({
  sidebarQuestions,
  activeQuestionId,
  routeMode = false,
  onSelect,
  variant = 'dark',
  className = '',
}: QuestionSidebarProps) {
  const { answeredIds } = useVisited()
  const isPaper = variant === 'paper'
  const { byDifficulty, bonus } = sidebarQuestions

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
          Shuffled · bonus cards listed separately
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
              <QuestionListItems
                questions={byDifficulty[key]}
                activeQuestionId={activeQuestionId}
                routeMode={routeMode}
                onSelect={onSelect}
                isPaper={isPaper}
                answeredIds={answeredIds}
              />
            </ul>
          </section>
        ))}

        <section className={isPaper ? 'border-b border-paper-border' : 'border-b border-border'}>
          <h3
            className={`border-b px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-bonus ${
              isPaper ? 'border-paper-border' : 'border-border'
            }`}
          >
            Bonus
          </h3>
          <ul>
            <QuestionListItems
              questions={bonus}
              activeQuestionId={activeQuestionId}
              routeMode={routeMode}
              onSelect={onSelect}
              isPaper={isPaper}
              answeredIds={answeredIds}
            />
          </ul>
        </section>
      </div>
    </aside>
  )
}
