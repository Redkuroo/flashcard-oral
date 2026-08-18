import type { FlashcardQuestion } from '../types'

export const BONUS_CARD_IDS = [2, 6, 9, 10, 17, 19, 22, 33, 44, 45] as const

export const bonusCards: Record<
  number,
  Pick<FlashcardQuestion, 'difficulty' | 'question' | 'answer' | 'bonus'>
> = {
  2: {
    difficulty: 'easy',
    bonus: true,
    question: 'You\'re fucking lucky. Walk.',
    answer: '',
  },
  6: {
    difficulty: 'easy',
    bonus: true,
    question: 'No oral. You didn\'t study anyway.',
    answer: '',
  },
  9: {
    difficulty: 'easy',
    bonus: true,
    question: 'Skipped. Smart — you had nothing.',
    answer: '',
  },
  10: {
    difficulty: 'easy',
    bonus: true,
    question: 'Free pass. You weren\'t ready.',
    answer: '',
  },
  17: {
    difficulty: 'medium',
    bonus: true,
    question: 'Dodged it. Your face says it all.',
    answer: '',
  },
  19: {
    difficulty: 'medium',
    bonus: true,
    question: 'Plot armor. Touch grass.',
    answer: '',
  },
  22: {
    difficulty: 'medium',
    bonus: true,
    question: 'Nobody noticed you. Perfect.',
    answer: '',
  },
  33: {
    difficulty: 'hard',
    bonus: true,
    question: 'God saved you. Again.',
    answer: '',
  },
  44: {
    difficulty: 'hard',
    bonus: true,
    question: 'Should\'ve destroyed you. Didn\'t.',
    answer: '',
  },
  45: {
    difficulty: 'hard',
    bonus: true,
    question: 'so you choose the Last card. and got lucky.',
    answer: '',
  },
}
