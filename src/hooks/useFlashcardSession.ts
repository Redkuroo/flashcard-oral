import { useCallback, useMemo, useState } from 'react'
import { QUESTIONS } from '../data/questions'
import type { Difficulty, FlashcardQuestion } from '../types'

export function useFlashcardSession() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [visitedIds, setVisitedIds] = useState<Set<number>>(() => new Set())
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const orderedQuestions = QUESTIONS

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
      const index = id - 1
      if (index < 0 || index >= orderedQuestions.length) return
      openQuestion(index)
    },
    [openQuestion, orderedQuestions.length],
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
  }
}
