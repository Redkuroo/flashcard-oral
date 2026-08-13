import { useCallback, useMemo, useState } from 'react'
import { QUESTIONS } from '../data/questions'
import { shuffleArray } from '../lib/shuffle'
import type { Difficulty, FlashcardQuestion } from '../types'

const SESSION_KEY = 'flashcard-oral-order'

function createInitialOrder(): number[] {
  const stored = sessionStorage.getItem(SESSION_KEY)
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as number[]
      if (parsed.length === QUESTIONS.length) return parsed
    } catch {
      sessionStorage.removeItem(SESSION_KEY)
    }
  }

  const order = shuffleArray(QUESTIONS.map((q) => q.id))
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(order))
  return order
}

export function useFlashcardSession() {
  const [order, setOrder] = useState<number[]>(() => createInitialOrder())
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [visitedIds, setVisitedIds] = useState<Set<number>>(() => new Set())
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const questionMap = useMemo(
    () => new Map(QUESTIONS.map((q) => [q.id, q])),
    [],
  )

  const orderedQuestions = useMemo(
    () =>
      order
        .map((id) => questionMap.get(id))
        .filter((q): q is FlashcardQuestion => q !== undefined),
    [order, questionMap],
  )

  const questionsByDifficulty = useMemo(() => {
    const groups: Record<Difficulty, FlashcardQuestion[]> = {
      easy: [],
      medium: [],
      hard: [],
    }

    for (const question of QUESTIONS) {
      groups[question.difficulty].push(question)
    }

    return groups
  }, [])

  const activeQuestion =
    activeIndex === null ? null : orderedQuestions[activeIndex] ?? null

  const openQuestion = useCallback((index: number) => {
    setActiveIndex(index)
    setSidebarOpen(false)
    const question = orderedQuestions[index]
    if (question) {
      setVisitedIds((prev) => new Set(prev).add(question.id))
    }
  }, [orderedQuestions])

  const closeStudy = useCallback(() => {
    setActiveIndex(null)
    setSidebarOpen(false)
  }, [])

  const goToQuestionId = useCallback(
    (id: number) => {
      const index = order.indexOf(id)
      if (index === -1) return
      openQuestion(index)
    },
    [openQuestion, order],
  )

  const goPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || current <= 0) return current
      const nextIndex = current - 1
      const question = orderedQuestions[nextIndex]
      if (question) {
        setVisitedIds((prev) => new Set(prev).add(question.id))
      }
      return nextIndex
    })
  }, [orderedQuestions])

  const goNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || current >= orderedQuestions.length - 1) {
        return current
      }
      const nextIndex = current + 1
      const question = orderedQuestions[nextIndex]
      if (question) {
        setVisitedIds((prev) => new Set(prev).add(question.id))
      }
      return nextIndex
    })
  }, [orderedQuestions])

  const reshuffle = useCallback(() => {
    const nextOrder = shuffleArray(QUESTIONS.map((q) => q.id))
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextOrder))
    setOrder(nextOrder)
    setActiveIndex(null)
    setVisitedIds(new Set())
    setSidebarOpen(false)
  }, [])

  return {
    orderedQuestions,
    questionsByDifficulty,
    activeIndex,
    activeQuestion,
    visitedIds,
    sidebarOpen,
    setSidebarOpen,
    openQuestion,
    closeStudy,
    goToQuestionId,
    goPrev,
    goNext,
    reshuffle,
  }
}
