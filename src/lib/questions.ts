import type { Difficulty, FlashcardQuestion, QuestionSetId } from '../types'
import { groupRegularByDifficulty } from '../data/buildQuestionSet'
import { shuffleArray } from './shuffle'

export interface SidebarQuestionGroups {
  byDifficulty: Record<Difficulty, FlashcardQuestion[]>
  bonus: FlashcardQuestion[]
}

interface ListOrder {
  easy: number[]
  medium: number[]
  hard: number[]
  bonus: number[]
}

function listOrderKey(setId: QuestionSetId) {
  return `flashcard-oral-list-order-${setId}`
}

export function createQuestionHelpers(
  questions: FlashcardQuestion[],
  setId: QuestionSetId,
) {
  function buildRegularGroups() {
    return groupRegularByDifficulty(questions)
  }

  function orderByIds(ids: number[]) {
    const questionMap = new Map(questions.map((q) => [q.id, q]))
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
    sessionStorage.setItem(listOrderKey(setId), JSON.stringify(order))
    return order
  }

  function loadListOrder(): ListOrder {
    const groups = buildRegularGroups()
    const bonus = getBonusQuestions()
    const stored = sessionStorage.getItem(listOrderKey(setId))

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
        sessionStorage.removeItem(listOrderKey(setId))
      }
    }

    return createShuffledOrder()
  }

  function getQuestionById(id: number) {
    return questions.find((q) => q.id === id)
  }

  function getQuestionsByDifficulty() {
    return buildRegularGroups()
  }

  function getShuffledSidebarQuestions() {
    return orderGroups(loadListOrder())
  }

  function getBonusQuestions() {
    return questions.filter((q) => q.bonus)
  }

  return {
    totalQuestions: questions.length,
    getQuestionById,
    getQuestionsByDifficulty,
    getShuffledSidebarQuestions,
    getBonusQuestions,
  }
}
