import type { FlashcardQuestion } from '../types'

export const BONUS_CARD_IDS = [2, 6, 9, 10, 17, 19, 22, 33, 44, 45] as const

export const bonusCards: Record<
  number,
  Pick<FlashcardQuestion, 'difficulty' | 'question' | 'answer' | 'bonus'>
> = {
  2: {
    difficulty: 'easy',
    bonus: true,
    question: 'You are fucking lucky!',
    answer: '',
  },
  6: {
    difficulty: 'easy',
    bonus: true,
    question:
      'The oral gods took mercy on your worthless soul. Swallow your relief and drag your useless ass out of here.',
    answer: '',
  },
  9: {
    difficulty: 'easy',
    bonus: true,
    question:
      'Zero questions asked, which is fantastic considering you didn\'t have a single intelligent answer ready. Take the free pass and shut up.',
    answer: '',
  },
  10: {
    difficulty: 'easy',
    bonus: true,
    question:
      'Lucky draw! Not like your lazy ass actually prepped for this anyway.',
    answer: '',
  },
  17: {
    difficulty: 'medium',
    bonus: true,
    question:
      'the universe took one look at your pathetic face and took pity. No oral for you today, dodge artist.',
    answer: '',
  },
  19: {
    difficulty: 'medium',
    bonus: true,
    question:
      'Thickest plot armor in history. How a side-character like you survived this is a medical anomaly. Get out of here and touch grass.',
    answer: '',
  },
  22: {
    difficulty: 'medium',
    bonus: true,
    question:
      'Certified horseshoe-up-the-ass bastard. No oral today—now scramble before someone notices the mistake and calls you back up.',
    answer: '',
  },
  33: {
    difficulty: 'hard',
    bonus: true,
    question:
      'You just glitched the entire matrix, you lucky bastard. God clearly plays favorites, and it makes zero sense that it\'s you.',
    answer: '',
  },
  44: {
    difficulty: 'hard',
    bonus: true,
    question:
      'Statistically, your dumb ass should have been utterly destroyed. Go celebrate your totally unearned, mathematically offensive miracle.',
    answer: '',
  },
  45: {
    difficulty: 'hard',
    bonus: true,
    question:
      'so you chooses the Last card and your talentless ass pulls it off again? Absolutely infuriating. Piss off and go enjoy your win, you bastard.',
    answer: '',
  },
}
