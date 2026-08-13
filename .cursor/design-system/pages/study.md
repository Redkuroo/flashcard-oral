# Page Override — Study View (Split)

> Overrides `.cursor/design-system/MASTER.md` when a flashcard is opened.

## Layout

```
┌─────────────────────────────────┬──────────────┐
│  Main (flex 1)                  │  Sidebar     │
│  ← Back to grid                 │  320px fixed │
│  Progress: 12 / 45              │  scrollable  │
│  [Difficulty badge]             │              │
│  Question text                  │  EASY        │
│  [Reveal Answer]                │  · items…    │
│  Answer (hidden until reveal)   │  MEDIUM      │
│  ← Prev          Next →         │  · items…    │
│                                 │  HARD        │
│                                 │  · items…    │
└─────────────────────────────────┴──────────────┘
```

## Main Panel

- Back link: ghost button, top-left, returns to grid preserving shuffle order
- Progress indicator: `"12 / 45"` in `--color-text-muted`
- Active question uses `--font-heading`, clamp 22–28px
- Answer hidden by default; "Reveal Answer" primary button toggles visibility
- Prev/Next at bottom; disable at sequence boundaries

## Sidebar (Right)

- Fixed width `--sidebar-width` (320px), full viewport height, sticky
- Three sections: **Easy**, **Medium**, **Hard** — always in that order
- Each section lists all questions of that difficulty (by original id + truncated text)
- Active item: `--sidebar-item--active` with left glow border
- Clicking item jumps to that question in the **shuffled** sequence

## Randomization Rules

- Sidebar groups by **original** difficulty from data
- Sidebar item label: `"Q{id}"` + first ~40 chars of question
- Navigation (Prev/Next) follows **shuffled** order, not sidebar order
- Highlight active item in sidebar when its question is showing

## Mobile (<768px)

- Sidebar becomes **bottom drawer** or slide-over from right
- Toggle via "List" icon button in header
- Drawer overlay: `--color-overlay` + backdrop
- Main panel full width when drawer closed

## Transitions

- Enter study view: main content fade-in 200ms, sidebar slide-from-right 250ms
- Question change: crossfade 150ms (opacity only, no horizontal slide)
