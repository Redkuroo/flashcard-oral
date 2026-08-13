import { QUESTIONS } from '../data/questions'
import type { Difficulty, FlashcardQuestion } from '../types'

export const TOTAL_QUESTIONS = QUESTIONS.length

export function getQuestionById(id: number): FlashcardQuestion | undefined {
  return QUESTIONS.find((q) => q.id === id)
}

export function getQuestionsByDifficulty(): Record<
  Difficulty,
  FlashcardQuestion[]
> {
  const groups: Record<Difficulty, FlashcardQuestion[]> = {
    easy: [],
    medium: [],
    hard: [],
  }

  for (const question of QUESTIONS) {
    groups[question.difficulty].push(question)
  }

  return groups
}

export function getBonusQuestions(): FlashcardQuestion[] {
  return QUESTIONS.filter((q) => q.bonus)
}
