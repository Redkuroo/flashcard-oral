import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getQuestionsForSet } from '../data/questionSets'
import { createQuestionHelpers } from '../lib/questions'
import type { QuestionSetId } from '../types'

const SET_STORAGE_KEY = 'flashcard-oral-question-set'

interface QuestionSetContextValue {
  questionSetId: QuestionSetId
  setQuestionSetId: (setId: QuestionSetId) => void
  questions: ReturnType<typeof getQuestionsForSet>
  totalQuestions: number
  getQuestionById: (id: number) => ReturnType<typeof getQuestionsForSet>[number] | undefined
  getQuestionsByDifficulty: ReturnType<typeof createQuestionHelpers>['getQuestionsByDifficulty']
  getShuffledSidebarQuestions: ReturnType<
    typeof createQuestionHelpers
  >['getShuffledSidebarQuestions']
  getBonusQuestions: ReturnType<typeof createQuestionHelpers>['getBonusQuestions']
  sidebarQuestions: ReturnType<
    typeof createQuestionHelpers
  >['getShuffledSidebarQuestions'] extends () => infer R
    ? R
    : never
}

const QuestionSetContext = createContext<QuestionSetContextValue | null>(null)

function loadQuestionSetId(): QuestionSetId {
  const stored = localStorage.getItem(SET_STORAGE_KEY)
  return stored === 'CC104' ? 'CC104' : 'WS'
}

export function QuestionSetProvider({ children }: { children: ReactNode }) {
  const [questionSetId, setQuestionSetIdState] = useState<QuestionSetId>(() =>
    loadQuestionSetId(),
  )

  const questions = useMemo(
    () => getQuestionsForSet(questionSetId),
    [questionSetId],
  )

  const helpers = useMemo(
    () => createQuestionHelpers(questions, questionSetId),
    [questions, questionSetId],
  )

  const sidebarQuestions = useMemo(
    () => helpers.getShuffledSidebarQuestions(),
    [helpers],
  )

  const setQuestionSetId = useCallback((setId: QuestionSetId) => {
    setQuestionSetIdState(setId)
    localStorage.setItem(SET_STORAGE_KEY, setId)
  }, [])

  const value = useMemo(
    () => ({
      questionSetId,
      setQuestionSetId,
      questions,
      totalQuestions: helpers.totalQuestions,
      getQuestionById: helpers.getQuestionById,
      getQuestionsByDifficulty: helpers.getQuestionsByDifficulty,
      getShuffledSidebarQuestions: helpers.getShuffledSidebarQuestions,
      getBonusQuestions: helpers.getBonusQuestions,
      sidebarQuestions,
    }),
    [questionSetId, setQuestionSetId, questions, helpers, sidebarQuestions],
  )

  return (
    <QuestionSetContext.Provider value={value}>
      {children}
    </QuestionSetContext.Provider>
  )
}

export function useQuestionSet() {
  const context = useContext(QuestionSetContext)
  if (!context) {
    throw new Error('useQuestionSet must be used within QuestionSetProvider')
  }
  return context
}
