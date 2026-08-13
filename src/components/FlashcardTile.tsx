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
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border bg-surface transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:border-border-subtle hover:bg-surface-raised hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-glow ${
        visited
          ? 'border-t-2 border-t-accent-glow border-x-border border-b-border shadow-glow'
          : 'border-border'
      }`}
    >
      <span className="font-heading text-xl font-semibold text-text">
        {displayNumber}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.08em] text-text-muted">
        {visited ? 'Opened' : 'Tap'}
      </span>
    </button>
  )
}
