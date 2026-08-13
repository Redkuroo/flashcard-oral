import { QUESTIONS } from '../data/questions'
import type { Difficulty, FlashcardQuestion } from '../types'
import { shuffleArray } from './shuffle'

export const TOTAL_QUESTIONS = QUESTIONS.length

const LIST_ORDER_KEY = 'flashcard-oral-list-order-v3'

export interface SidebarQuestionGroups {
  byDifficulty: Record<Difficulty, FlashcardQuestion[]>
  bonus: FlashcardQuestion[]
}

function isBonusQuestion(question: FlashcardQuestion): boolean {
  return question.bonus === true
}

function buildRegularGroups(): Record<Difficulty, FlashcardQuestion[]> {
  const groups: Record<Difficulty, FlashcardQuestion[]> = {
    easy: [],
    medium: [],
    hard: [],
  }

  for (const question of QUESTIONS) {
    if (isBonusQuestion(question)) continue
    groups[question.difficulty].push(question)
  }

  return groups
}

interface ListOrder {
  easy: number[]
  medium: number[]
  hard: number[]
  bonus: number[]
}

function orderByIds(ids: number[]): FlashcardQuestion[] {
  const questionMap = new Map(QUESTIONS.map((q) => [q.id, q]))
  return ids
    .map((id) => questionMap.get(id))
    .filter((q): q is FlashcardQuestion => q !== undefined)
}

function orderGroups(order: ListOrder): SidebarQuestionGroups {
  return {
    byDifficulty: {
      easy: orderByIds(order.easy),
      medium: orderByIds(order.medium),
      hard: orderByIds(order.hard),
    },
    bonus: orderByIds(order.bonus),
  }
}

function createShuffledOrder(): ListOrder {
  const groups = buildRegularGroups()
  const bonus = getBonusQuestions()
  const order: ListOrder = {
    easy: shuffleArray(groups.easy.map((q) => q.id)),
    medium: shuffleArray(groups.medium.map((q) => q.id)),
    hard: shuffleArray(groups.hard.map((q) => q.id)),
    bonus: shuffleArray(bonus.map((q) => q.id)),
  }
  sessionStorage.setItem(LIST_ORDER_KEY, JSON.stringify(order))
  return order
}

function loadListOrder(): ListOrder {
  const groups = buildRegularGroups()
  const bonus = getBonusQuestions()
  const stored = sessionStorage.getItem(LIST_ORDER_KEY)

  if (stored) {
    try {
      const parsed = JSON.parse(stored) as ListOrder
      const valid =
        parsed.easy?.length === groups.easy.length &&
        parsed.medium?.length === groups.medium.length &&
        parsed.hard?.length === groups.hard.length &&
        parsed.bonus?.length === bonus.length
      if (valid) return parsed
    } catch {
      sessionStorage.removeItem(LIST_ORDER_KEY)
    }
  }

  return createShuffledOrder()
}

export function getQuestionById(id: number): FlashcardQuestion | undefined {
  return QUESTIONS.find((q) => q.id === id)
}

export function getQuestionsByDifficulty(): Record<
  Difficulty,
  FlashcardQuestion[]
> {
  return buildRegularGroups()
}

export function getShuffledSidebarQuestions(): SidebarQuestionGroups {
  return orderGroups(loadListOrder())
}

export function getBonusQuestions(): FlashcardQuestion[] {
  return QUESTIONS.filter((q) => q.bonus)
}
