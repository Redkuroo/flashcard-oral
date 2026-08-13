import { Outlet, useParams } from 'react-router-dom'
import { AppHeader } from '../components/AppHeader'
import { QuestionSidebar } from '../components/QuestionSidebar'
import { getQuestionsByDifficulty } from '../lib/questions'

export function AppLayout() {
  const { id } = useParams()
  const activeQuestionId = id ? Number(id) : null
  const questionsByDifficulty = getQuestionsByDifficulty()

  return (
    <div className="flex min-h-svh flex-col bg-bg">
      <AppHeader />

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto">
          <Outlet />
        </div>

        <aside className="sticky top-0 h-full min-h-0 w-[min(42vw,320px)] shrink-0 border-l border-border sm:w-sidebar">
          <QuestionSidebar
            questionsByDifficulty={questionsByDifficulty}
            activeQuestionId={activeQuestionId}
            routeMode
          />
        </aside>
      </div>
    </div>
  )
}
