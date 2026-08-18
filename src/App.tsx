import { Route, Routes } from 'react-router-dom'
import { QuestionSetProvider } from './context/QuestionSetContext'
import { VisitedProvider } from './context/VisitedContext'
import { AppLayout } from './layouts/AppLayout'
import { GridPage } from './pages/GridPage'
import { StudyPage } from './pages/StudyPage'

function App() {
  return (
    <QuestionSetProvider>
      <VisitedProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<GridPage />} />
            <Route path="/question/:id" element={<StudyPage />} />
          </Route>
        </Routes>
      </VisitedProvider>
    </QuestionSetProvider>
  )
}

export default App
