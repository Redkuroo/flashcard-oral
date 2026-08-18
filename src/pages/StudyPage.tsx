import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { StudyView } from '../components/StudyView'
import { useQuestionSet } from '../context/QuestionSetContext'
import { useVisited } from '../context/VisitedContext'

export function StudyPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getQuestionById, totalQuestions } = useQuestionSet()
  const { markVisited } = useVisited()
  const questionId = Number(id)
  const question = getQuestionById(questionId)

  useEffect(() => {
    if (question) {
      markVisited(question.id)
    }
  }, [markVisited, question])

  if (!question || Number.isNaN(questionId)) {
    return <Navigate to="/" replace />
  }

  const activeIndex = questionId - 1

  return (
    <StudyView
      question={question}
      activeIndex={activeIndex}
      total={totalQuestions}
      onPrev={() => navigate(`/question/${questionId - 1}`)}
      onNext={() => navigate(`/question/${questionId + 1}`)}
      backTo={
        <Link
          to="/"
          className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-muted transition-colors duration-150 hover:border-border-subtle hover:text-text"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to grid
        </Link>
      }
    />
  )
}
