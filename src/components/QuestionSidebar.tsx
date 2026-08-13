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
  onSelect: (id: number) => void
}

export function QuestionSidebar({
  questionsByDifficulty,
  activeQuestionId,
  onSelect,
}: QuestionSidebarProps) {
  return (
    <aside className="flex h-full flex-col overflow-hidden bg-surface shadow-lg">
      <div className="border-b border-border px-6 py-4">
        <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-text-muted">
          Question List
        </h2>
        <p className="mt-1 text-xs text-text-subtle">Grouped by difficulty</p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {sections.map(({ key, label, headerClass }) => (
          <section key={key} className="border-b border-border last:border-b-0">
            <h3
              className={`border-b border-border px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] ${headerClass}`}
            >
              {label}
            </h3>
            <ul>
              {questionsByDifficulty[key].map((question) => {
                const isActive = question.id === activeQuestionId
                return (
                  <li key={question.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(question.id)}
                      className={`block w-full cursor-pointer border-l-[3px] px-6 py-2.5 text-left text-sm transition-[background-color,border-color,color] duration-150 ${
                        isActive
                          ? 'border-l-accent-glow bg-surface-raised text-text'
                          : 'border-l-transparent text-text-muted hover:bg-surface-raised hover:text-text'
                      }`}
                    >
                      <span className="font-semibold">Q{question.id}</span>
                      <span className="ml-2 text-text-subtle">
                        {truncate(question.question)}
                      </span>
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
