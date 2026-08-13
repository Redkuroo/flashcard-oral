interface FlashcardTileProps {
  displayNumber: number
  visited: boolean
  bonus?: boolean
}

export function FlashcardTile({
  displayNumber,
  visited,
  bonus = false,
}: FlashcardTileProps) {
  if (visited) {
    return (
      <div
        aria-label={`Question ${displayNumber}${bonus ? ' bonus' : ''} opened`}
        className="group aspect-square w-full rounded-lg p-1 transition-transform duration-200 ease-out hover:-translate-y-0.5"
      >
        <div
          className={`bifold bifold--mini h-full w-full ${bonus ? 'ring-1 ring-bonus/50' : ''}`}
        >
          <div className="bifold-page bifold-page--left">
            <div className="flex h-full flex-col items-center justify-center">
              <span className="font-heading text-lg font-semibold text-paper-text">
                {displayNumber}
              </span>
            </div>
          </div>
          <div className="bifold-page bifold-page--right">
            <div className="flex h-full items-center justify-center px-1">
              <span className="text-[8px] font-semibold uppercase tracking-[0.12em] text-paper-subtle">
                Open
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`group flex aspect-square w-full cursor-pointer flex-col items-center justify-center rounded-xl border bg-surface transition-[border-color,box-shadow,background-color] duration-150 ease-out hover:bg-surface-raised hover:shadow-sm ${
        bonus
          ? 'border-bonus/40 hover:border-bonus/60'
          : 'border-border hover:border-border-subtle'
      }`}
    >
      <span
        className={`font-heading text-xl font-semibold ${bonus ? 'text-bonus' : 'text-text'}`}
      >
        {displayNumber}
      </span>
      <span
        className={`mt-1 text-[10px] uppercase tracking-[0.08em] ${
          bonus ? 'text-bonus/80' : 'text-text-muted'
        }`}
      >
        {bonus ? 'Bonus' : 'Tap'}
      </span>
    </div>
  )
}
