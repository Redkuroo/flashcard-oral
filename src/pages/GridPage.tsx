import { GridView } from '../components/GridView'
import { useVisited } from '../context/VisitedContext'
import { QUESTIONS } from '../data/questions'

export function GridPage() {
  const { visitedIds } = useVisited()

  return <GridView questions={QUESTIONS} visitedIds={visitedIds} />
}
