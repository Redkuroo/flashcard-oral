import { useFlashcardSession } from './hooks/useFlashcardSession'
import { GridView } from './components/GridView'
import { StudyView } from './components/StudyView'

function App() {
  const {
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
  } = useFlashcardSession()

  if (activeQuestion !== null && activeIndex !== null) {
    return (
      <StudyView
        question={activeQuestion}
        activeIndex={activeIndex}
        total={orderedQuestions.length}
        questionsByDifficulty={questionsByDifficulty}
        sidebarOpen={sidebarOpen}
        onSidebarOpenChange={setSidebarOpen}
        onClose={closeStudy}
        onSelectQuestion={goToQuestionId}
        onPrev={goPrev}
        onNext={goNext}
      />
    )
  }

  return (
    <GridView
      questions={orderedQuestions}
      visitedIds={visitedIds}
      onOpen={openQuestion}
      onShuffle={reshuffle}
    />
  )
}

export default App
