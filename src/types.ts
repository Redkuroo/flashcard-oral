export type Difficulty = 'easy' | 'medium' | 'hard'

export type QuestionSetId = 'WS' | 'CC104'

export interface FlashcardQuestion {
  id: number
  difficulty: Difficulty
  question: string
  answer: string
  bonus?: boolean
}

export const BONUS_CARD_IDS = [2, 6, 9, 10, 17, 19, 22, 33, 44, 45] as const

export const QUESTION_SETS: QuestionSetId[] = ['WS', 'CC104']
