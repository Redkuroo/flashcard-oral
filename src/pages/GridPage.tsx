import { GridView } from '../components/GridView'
import { useQuestionSet } from '../context/QuestionSetContext'
import { useVisited } from '../context/VisitedContext'

export function GridPage() {
  const { questions } = useQuestionSet()
  const { visitedIds } = useVisited()

  return <GridView questions={questions} visitedIds={visitedIds} />
}
