import type { Difficulty, FlashcardQuestion } from '../types'
import { bonusCards } from './bonusCards'

export interface QuestionContent {
  question: string
  answer: string
}

export interface SlotAssignment {
  easy: number[]
  medium: number[]
  hard: number[]
}

export function buildQuestionSet(
  easyContent: QuestionContent[],
  mediumContent: QuestionContent[],
  hardContent: QuestionContent[],
  slots: SlotAssignment,
): FlashcardQuestion[] {
  const map = new Map<number, FlashcardQuestion>()

  slots.easy.forEach((id, index) => {
    map.set(id, { id, difficulty: 'easy', ...easyContent[index] })
  })

  slots.medium.forEach((id, index) => {
    map.set(id, { id, difficulty: 'medium', ...mediumContent[index] })
  })

  slots.hard.forEach((id, index) => {
    map.set(id, { id, difficulty: 'hard', ...hardContent[index] })
  })

  Object.entries(bonusCards).forEach(([id, card]) => {
    map.set(Number(id), { id: Number(id), ...card })
  })

  return Array.from({ length: 45 }, (_, index) => {
    const id = index + 1
    const question = map.get(id)
    if (!question) {
      throw new Error(`Missing flashcard definition for id ${id}`)
    }
    return question
  })
}

export function groupRegularByDifficulty(
  questions: FlashcardQuestion[],
): Record<Difficulty, FlashcardQuestion[]> {
  const groups: Record<Difficulty, FlashcardQuestion[]> = {
    easy: [],
    medium: [],
    hard: [],
  }

  for (const question of questions) {
    if (question.bonus) continue
    groups[question.difficulty].push(question)
  }

  return groups
}
