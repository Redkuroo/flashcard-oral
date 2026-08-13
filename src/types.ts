export type Difficulty = 'easy' | 'medium' | 'hard'

export interface FlashcardQuestion {
  id: number
  difficulty: Difficulty
  question: string
  answer: string
}
