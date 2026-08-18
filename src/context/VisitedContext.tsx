import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useQuestionSet } from './QuestionSetContext'
import type { QuestionSetId } from '../types'

interface VisitedContextValue {
  visitedIds: Set<number>
  answeredIds: Set<number>
  markVisited: (id: number) => void
  markAnswered: (id: number) => void
}

const VisitedContext = createContext<VisitedContextValue | null>(null)

function storageKey(setId: QuestionSetId, kind: 'visited' | 'answered') {
  return `flashcard-oral-${kind}-${setId}`
}

function loadIdSet(setId: QuestionSetId, kind: 'visited' | 'answered'): Set<number> {
  const stored = sessionStorage.getItem(storageKey(setId, kind))
  if (!stored) return new Set()

  try {
    const parsed = JSON.parse(stored) as number[]
    return new Set(parsed)
  } catch {
    sessionStorage.removeItem(storageKey(setId, kind))
    return new Set()
  }
}

function saveIdSet(
  setId: QuestionSetId,
  kind: 'visited' | 'answered',
  ids: Set<number>,
) {
  sessionStorage.setItem(storageKey(setId, kind), JSON.stringify([...ids]))
}

export function VisitedProvider({ children }: { children: ReactNode }) {
  const { questionSetId } = useQuestionSet()
  const [visitedIds, setVisitedIds] = useState<Set<number>>(() =>
    loadIdSet(questionSetId, 'visited'),
  )
  const [answeredIds, setAnsweredIds] = useState<Set<number>>(() =>
    loadIdSet(questionSetId, 'answered'),
  )

  useEffect(() => {
    setVisitedIds(loadIdSet(questionSetId, 'visited'))
    setAnsweredIds(loadIdSet(questionSetId, 'answered'))
  }, [questionSetId])

  const markVisited = useCallback(
    (id: number) => {
      setVisitedIds((prev) => {
        const next = new Set(prev).add(id)
        saveIdSet(questionSetId, 'visited', next)
        return next
      })
    },
    [questionSetId],
  )

  const markAnswered = useCallback(
    (id: number) => {
      setAnsweredIds((prev) => {
        const next = new Set(prev).add(id)
        saveIdSet(questionSetId, 'answered', next)
        return next
      })
    },
    [questionSetId],
  )

  const value = useMemo(
    () => ({ visitedIds, answeredIds, markVisited, markAnswered }),
    [visitedIds, answeredIds, markVisited, markAnswered],
  )

  return (
    <VisitedContext.Provider value={value}>{children}</VisitedContext.Provider>
  )
}

export function useVisited() {
  const context = useContext(VisitedContext)
  if (!context) {
    throw new Error('useVisited must be used within VisitedProvider')
  }
  return context
}
