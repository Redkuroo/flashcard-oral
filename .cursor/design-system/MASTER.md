# Design System Master — Flashcard Oral

> **Hierarchy:** When building a page, check `.cursor/design-system/pages/[page-name].md` first.
> Page rules **override** this Master. If no page file exists, follow this document exclusively.

**Project:** Flashcard Oral  
**Stack:** React 19 + Vite + TypeScript (CSS Modules or plain CSS)  
**Generated:** 2026-08-13  
**Category:** Education / Oral Exam Prep

---

## Style Decision

From the available style catalog, this app uses a **hybrid of four styles** chosen for a black-themed, 45-card oral flashcard study tool:

| Priority | Style | Why |
|----------|-------|-----|
| **Primary** | **Dark Mode (OLED) #7** | Pure black `#000000` base, low eye strain for long study sessions, WCAG AAA contrast, OLED power savings |
| **Layout** | **Bento Box Grid #21** | Modular tile grid for 45 flashcards — scannable, Apple-style hierarchy, responsive auto-fit |
| **Interaction** | **Micro-interactions #16** | 50–200ms feedback on card tap, difficulty badges, sidebar selection, shuffle indicator |
| **Detail View** | **Dimensional Layering #28** | Split-pane study view: elevated main card + recessed right sidebar with depth |

### Rejected Styles (and why)

| Style | Reason |
|-------|--------|
| Vibrant & Block-based | Too playful/loud for focused oral prep |
| Glassmorphism / Liquid Glass | Frosted panels fight pure-black OLED; adds visual noise |
| Neumorphism | Requires mid-grey surfaces; conflicts with `#000000` base |
| Cyberpunk / Y2K / Vaporwave | Distracting; hurts readability during study |
| Kids/Education typography | Comic Neue/Baloo 2 feel childish for oral exam context |

---

## App Architecture (UI Surfaces)

```
┌─────────────────────────────────────────────────────────────┐
│  GRID VIEW (default)                                        │
│  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐   45 bento tiles       │
│  │ 01 │ │ 02 │ │ 03 │ │ 04 │ │ 05 │   (randomized order)  │
│  └────┘ └────┘ └────┘ └────┘ └────┘                        │
│  ... 9 columns desktop · 3–4 mobile · 6 tablet             │
└─────────────────────────────────────────────────────────────┘
                          │ click tile
                          ▼
┌──────────────────────────────┬──────────────────────────────┐
│  STUDY VIEW (split)          │  SIDEBAR (fixed right)       │
│  Active flashcard            │  Easy    · Q1, Q4, Q7…       │
│  Question + answer reveal    │  Medium  · Q2, Q5, Q9…       │
│  Prev / Next navigation      │  Hard    · Q3, Q6, Q8…       │
│                              │  45 items total, scrollable  │
└──────────────────────────────┴──────────────────────────────┘
```

**Behavior rules:**
- All 45 questions are **hardcoded** in source data
- Display order is **randomized** on load (persist seed in `sessionStorage` optional)
- Opening a card enters **Study View** with sidebar visible
- Sidebar groups questions by **Easy / Medium / Hard** — color-coded, not icon-only
- Clicking a sidebar item jumps to that question in the randomized sequence

---

## Color Palette

Pure black foundation with restrained accents. Avoid pure white backgrounds anywhere.

| Token | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| Background | `#000000` | `--color-bg` | Page canvas, OLED base |
| Surface | `#121212` | `--color-surface` | Cards, sidebar panel |
| Surface Raised | `#1A1A1A` | `--color-surface-raised` | Hover/active tiles, elevated card |
| Border | `#27272A` | `--color-border` | Tile outlines, dividers |
| Border Subtle | `#3F3F46` | `--color-border-subtle` | Focus rings, hover borders |
| Text Primary | `#FAFAFA` | `--color-text` | Headings, question body |
| Text Secondary | `#A1A1AA` | `--color-text-muted` | Labels, card numbers, metadata |
| Text Tertiary | `#71717A` | `--color-text-subtle` | Placeholder, disabled |
| Accent | `#E4E4E7` | `--color-accent` | Primary CTA text on dark buttons |
| Accent Glow | `#0080FF` | `--color-accent-glow` | Active indicator, focus glow (sparingly) |
| **Easy** | `#22C55E` | `--color-easy` | Easy badge, sidebar section |
| **Medium** | `#F59E0B` | `--color-medium` | Medium badge, sidebar section |
| **Hard** | `#EF4444` | `--color-hard` | Hard badge, sidebar section |
| Success | `#22C55E` | `--color-success` | "Got it" / completed state |
| Overlay | `rgba(0,0,0,0.72)` | `--color-overlay` | Mobile sidebar backdrop |

**OLED rules:**
- Never use `#FFFFFF` as a background
- Body text: `#FAFAFA` or `#E4E4E7` — not pure white everywhere
- Neon glow only on **active/focus** states: `text-shadow: 0 0 12px rgba(0,128,255,0.4)`
- Difficulty colors are the **only** saturated hues in the UI

---

## Typography

**Pairing:** Modern Professional — readable for long study sessions.

| Role | Font | Weight | Size (desktop) |
|------|------|--------|----------------|
| Display / App title | Poppins | 600–700 | 28–32px |
| Card number | Poppins | 600 | 14px |
| Question (study) | Poppins | 500 | 22–28px |
| Answer / body | Open Sans | 400 | 16–18px |
| Sidebar labels | Open Sans | 600 | 12px uppercase, tracking-wide |
| Sidebar items | Open Sans | 400 | 14px |

```css
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');

:root {
  --font-heading: 'Poppins', system-ui, sans-serif;
  --font-body: 'Open Sans', system-ui, sans-serif;
}
```

**Line height:** 1.5 body · 1.25 headings · 1.6 for question text

---

## Spacing & Layout Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Badge padding |
| `--space-sm` | 8px | Inline gaps |
| `--space-md` | 16px | Card padding, grid gap (mobile) |
| `--space-lg` | 24px | Section padding |
| `--space-xl` | 32px | Study view padding |
| `--space-2xl` | 48px | Page margins |
| `--radius-sm` | 8px | Badges, buttons |
| `--radius-md` | 12px | Flashcard tiles |
| `--radius-lg` | 16px | Study card, sidebar |
| `--sidebar-width` | 320px | Right question list (280px tablet) |
| `--grid-gap` | 12px | Bento grid gap |
| `--max-content` | 1280px | Grid container max-width |

### Responsive Grid (45 cards)

| Breakpoint | Columns | Notes |
|------------|---------|-------|
| ≥1280px | 9 | 9×5 grid, ideal for 45 cards |
| 1024–1279px | 6 | 6×8 rows |
| 768–1023px | 4 | 4×12 rows |
| <768px | 3 | 3×15 rows; sidebar becomes drawer |

```css
.flashcard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: var(--grid-gap);
  max-width: var(--max-content);
  margin: 0 auto;
  padding: var(--space-lg);
}

@media (min-width: 1280px) {
  .flashcard-grid {
    grid-template-columns: repeat(9, 1fr);
  }
}
```

---

## Elevation & Shadows (Dimensional Layering)

OLED-friendly shadows use black alpha, not grey blur on white.

| Level | Token | Value | Usage |
|-------|-------|-------|-------|
| 0 | `--shadow-none` | none | Flat grid tiles at rest |
| 1 | `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.6)` | Tile hover |
| 2 | `--shadow-md` | `0 4px 12px rgba(0,0,0,0.8)` | Active study card |
| 3 | `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.9)` | Sidebar panel |
| Glow | `--shadow-glow` | `0 0 20px rgba(0,128,255,0.15)` | Selected tile / active question |

**Z-index scale:**
- `--z-base`: 0 — grid
- `--z-raised`: 10 — hovered tile
- `--z-sidebar`: 20 — question list
- `--z-overlay`: 30 — mobile drawer backdrop
- `--z-modal`: 40 — dialogs (if any)

---

## Motion & Micro-interactions

| Interaction | Duration | Easing | Effect |
|-------------|----------|--------|--------|
| Tile hover | 150ms | ease-out | `border-color` + `--shadow-sm`, no scale |
| Tile active/selected | 200ms | ease | `--color-surface-raised` + `--shadow-glow` |
| View transition (grid → study) | 250ms | ease-in-out | Fade + slide sidebar from right |
| Sidebar item hover | 100ms | ease | Background `#1A1A1A` |
| Sidebar item active | 150ms | ease | Left border 3px difficulty color |
| Answer reveal | 200ms | ease | Opacity 0→1, no flip animation |
| Shuffle/regenerate | 300ms | ease | Staggered tile fade (max 50ms delay each) |

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Do not:** use layout-shifting `scale()` on hover · card flip 3D · parallax · bounce easing

---

## Component Specs

### Flashcard Tile (Grid)

```css
.flashcard-tile {
  aspect-ratio: 1;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;
}

.flashcard-tile:hover {
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
}

.flashcard-tile:focus-visible {
  outline: 2px solid var(--color-accent-glow);
  outline-offset: 2px;
}

.flashcard-tile--opened {
  border-color: var(--color-accent-glow);
  box-shadow: var(--shadow-glow);
}

.flashcard-tile__number {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text);
}

.flashcard-tile__status {
  font-size: 0.625rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
  margin-top: var(--space-xs);
}
```

### Difficulty Badge

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.badge--easy   { color: var(--color-easy);   background: rgba(34, 197, 94, 0.12);  border: 1px solid rgba(34, 197, 94, 0.3); }
.badge--medium { color: var(--color-medium); background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3); }
.badge--hard   { color: var(--color-hard);   background: rgba(239, 68, 68, 0.12);  border: 1px solid rgba(239, 68, 68, 0.3); }
```

### Study Card (Main Panel)

```css
.study-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-xl);
  box-shadow: var(--shadow-md);
  min-height: 280px;
}

.study-card__question {
  font-family: var(--font-heading);
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  font-weight: 500;
  color: var(--color-text);
  line-height: 1.4;
}

.study-card__answer {
  margin-top: var(--space-lg);
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-border);
  font-family: var(--font-body);
  color: var(--color-text-muted);
}
```

### Sidebar (Question List)

```css
.question-sidebar {
  width: var(--sidebar-width);
  height: 100vh;
  position: sticky;
  top: 0;
  background: var(--color-surface);
  border-left: 1px solid var(--color-border);
  box-shadow: var(--shadow-lg);
  overflow-y: auto;
  z-index: var(--z-sidebar);
}

.sidebar-section__header {
  padding: var(--space-md) var(--space-lg);
  font-family: var(--font-body);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-bottom: 1px solid var(--color-border);
}

.sidebar-section--easy   .sidebar-section__header { color: var(--color-easy); }
.sidebar-section--medium .sidebar-section__header { color: var(--color-medium); }
.sidebar-section--hard   .sidebar-section__header { color: var(--color-hard); }

.sidebar-item {
  display: block;
  width: 100%;
  padding: var(--space-sm) var(--space-lg);
  text-align: left;
  background: transparent;
  border: none;
  border-left: 3px solid transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: background 100ms ease, border-color 150ms ease, color 150ms ease;
}

.sidebar-item:hover {
  background: var(--color-surface-raised);
  color: var(--color-text);
}

.sidebar-item--active {
  background: var(--color-surface-raised);
  color: var(--color-text);
  border-left-color: var(--color-accent-glow);
}
```

### Buttons

```css
.btn {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 0.875rem;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, opacity 150ms ease;
}

.btn-primary {
  background: var(--color-text);
  color: var(--color-bg);
  border: 1px solid var(--color-text);
}

.btn-primary:hover { opacity: 0.9; }

.btn-ghost {
  background: transparent;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
}

.btn-ghost:hover {
  border-color: var(--color-border-subtle);
  color: var(--color-text);
}
```

---

## Icons

- **Library:** Lucide React (consistent 24×24 stroke icons)
- **Never** use emoji as UI icons
- Key icons: `Grid3x3`, `ChevronLeft`, `ChevronRight`, `Shuffle`, `BookOpen`, `List`

---

## Data Model (Reference)

```typescript
type Difficulty = 'easy' | 'medium' | 'hard';

interface FlashcardQuestion {
  id: number;           // 1–45
  difficulty: Difficulty;
  question: string;
  answer: string;
}

// On mount: shuffle display order, keep id→content mapping intact
// Sidebar: group by difficulty, list original ids
// Study view: navigate shuffled sequence
```

---

## Anti-Patterns (Do NOT Use)

- White or light-grey page backgrounds
- Playful/kids fonts (Comic Neue, Baloo 2)
- Glassmorphism blur on black (muddy contrast)
- Scale transforms that shift layout on hover
- Color-only difficulty indicators (always pair color + label)
- Emoji as icons
- Instant state changes (always 150–250ms transitions)
- Hidden focus states
- Horizontal scroll on mobile
- More than 3 accent hues beyond difficulty colors

---

## Pre-Delivery Checklist

### Visual
- [ ] Background is `#000000` or `#121212` only
- [ ] Text contrast ≥ 7:1 for body (OLED AAA)
- [ ] Difficulty uses green / amber / red badges + text labels
- [ ] All icons from Lucide, 24px consistent
- [ ] No emojis as icons

### Interaction
- [ ] All clickable elements have `cursor: pointer`
- [ ] Hover uses color/shadow, not scale
- [ ] Focus rings visible (`outline` or `border-left`)
- [ ] `prefers-reduced-motion` respected

### Layout
- [ ] 45 tiles visible via scroll (no pagination required)
- [ ] Study split: main + 320px sidebar on desktop
- [ ] Sidebar collapses to drawer < 768px
- [ ] Responsive at 375px, 768px, 1024px, 1440px

### App Logic
- [ ] 45 hardcoded questions with easy/medium/hard
- [ ] Randomized order on session start
- [ ] Sidebar grouped by difficulty
- [ ] Sidebar click syncs active study card
