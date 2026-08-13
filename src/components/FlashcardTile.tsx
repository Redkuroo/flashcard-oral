import { BifoldCard } from './BifoldCard'

interface FlashcardTileProps {
  displayNumber: number
  visited: boolean
  onOpen: () => void
}

export function FlashcardTile({
  displayNumber,
  visited,
  onOpen,
}: FlashcardTileProps) {
  if (visited) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open question ${displayNumber}`}
        className="group aspect-square w-full cursor-pointer rounded-lg p-1 transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-glow"
      >
        <BifoldCard
          mini
          className="h-full w-full"
          left={
            <div className="flex h-full flex-col items-center justify-center">
              <span className="font-heading text-lg font-semibold text-paper-text">
                {displayNumber}
              </span>
            </div>
          }
          right={
            <div className="flex h-full items-center justify-center px-1">
              <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-paper-subtle">
                Open
              </span>
            </div>
          }
        />
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex aspect-square w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-border bg-surface transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-border-subtle hover:bg-surface-raised hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-glow"
    >
      <span className="font-heading text-xl font-semibold text-text">
        {displayNumber}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.08em] text-text-muted">
        Tap
      </span>
    </button>
  )
}
