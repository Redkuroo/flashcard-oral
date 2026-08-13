import type { Difficulty } from '../types'

const styles: Record<Difficulty, string> = {
  easy: 'text-easy border-easy/30 bg-easy/10',
  medium: 'text-medium border-medium/30 bg-medium/10',
  hard: 'text-hard border-hard/30 bg-hard/10',
}

const labels: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

interface DifficultyBadgeProps {
  difficulty: Difficulty
}

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${styles[difficulty]}`}
    >
      {labels[difficulty]}
    </span>
  )
}
