import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

interface VisitedContextValue {
  visitedIds: Set<number>
  markVisited: (id: number) => void
}

const VisitedContext = createContext<VisitedContextValue | null>(null)

export function VisitedProvider({ children }: { children: ReactNode }) {
  const [visitedIds, setVisitedIds] = useState<Set<number>>(() => new Set())

  const markVisited = useCallback((id: number) => {
    setVisitedIds((prev) => new Set(prev).add(id))
  }, [])

  const value = useMemo(
    () => ({ visitedIds, markVisited }),
    [visitedIds, markVisited],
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
