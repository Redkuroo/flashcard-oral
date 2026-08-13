# Page Override — Grid View

> Overrides `.cursor/design-system/MASTER.md` for the 45-card landing grid.

## Layout

- Full-viewport black canvas (`--color-bg`)
- Header: app title left, optional "Shuffle" ghost button right
- Centered bento grid, max-width `--max-content`
- No sidebar on this view

## Grid Specifics

- **45 tiles** in randomized order (display index 1–45 on tile face)
- Tile shows: display number + optional "opened" dot if visited this session
- Tile aspect ratio: **1:1** (square)
- Gap: `--grid-gap` (12px)
- Desktop (≥1280px): **9 columns** → 5 clean rows
- Staggered entrance on shuffle: 30ms delay per tile, opacity fade only

## Tile States

| State | Visual |
|-------|--------|
| Default | `--color-surface`, `--color-border` |
| Hover | `--color-surface-raised`, `--shadow-sm` |
| Opened (visited) | Subtle `--color-accent-glow` top border 2px |
| Focus | 2px `--color-accent-glow` outline |

## Empty / Loading

- No skeleton loaders — data is hardcoded, render immediately
- If shuffle in progress, disable tile clicks for 300ms max

## Mobile (<768px)

- 3 columns, 12px page padding
- Header stacks: title above shuffle button
- Tiles min 96px width via `minmax(96px, 1fr)`
