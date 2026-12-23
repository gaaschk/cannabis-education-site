# Design System — Core

Status: proposal, not approval. Observed constraints from prior docs: static Astro build, no server/accounts/checkout, content-file strain data, URL-driven compare, layout-owned disclaimer, educational-only language. Assumptions: no brand mark or typeface exists yet; no visual QA has happened. Missing before sign-off: approved brand mark, fixture photography, source dataset, citation style.

## Principles
- Calm and modern: neutral surfaces, one muted accent, restrained motion.
- Educational, not medical: numbers always read as `commonly reported`.
- Reusable: every token maps to the screens in flows-and-screens.md.

## Type scale
Use a system stack so the static site needs no font download:
`--font-sans: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;`

| Token | Size/line | Use |
| --- | --- | --- |
| `--text-display` | clamp(2rem, 5vw, 2.75rem) / 1.1 | Home hero |
| `--text-title` | clamp(1.5rem, 3vw, 2rem) / 1.2 | Page titles |
| `--text-heading` | 1.25rem / 1.3 | Section headings |
| `--text-subhead` | 1.0625rem / 1.4 | Strain names, education subtitles |
| `--text-body` | 1rem / 1.6 | Body copy |
| `--text-small` | 0.875rem / 1.5 | Metadata, summaries |
| `--text-caption` | 0.8125rem / 1.5 | Tags, field labels |
| `--text-legal` | 0.75rem / 1.4 | Footer disclaimer only |

Only `--text-legal` sits below 1rem; never use it for body copy. Reading measure: 65ch max.

## Color
Neutral, desaturated palette; no neon or promotional green.

| Token | Value | Use |
| --- | --- | --- |
| `--color-bg` | #FAFAF8 | Page background |
| `--color-surface` | #FFFFFF | Cards, table, tray |
| `--color-surface-muted` | #F2F0EB | Muted panels, inline disclaimer |
| `--color-text-primary` | #1C1B1A | Body |
| `--color-text-secondary` | #57534E | Secondary body |
| `--color-text-tertiary` | #78716C | Captions, placeholders |
| `--color-border` | #D6D3D1 | Default borders |
| `--color-border-strong` | #A8A29E | Input borders |
| `--color-accent` | #4A6355 | Primary action, active chip |
| `--color-accent-hover` | #3D5448 | Hover/pressed accent |
| `--color-accent-soft-bg` | #EAF0EC | Selected chip background |
| `--color-focus-ring` | #155E75 | Focus outline |
| `--color-warning` | #9A3412 | `[NEEDS SOURCE]` markers |

Accent is for actions and selected states, not decoration. Warning is never used decoratively.

## Spacing, grid, breakpoints
4pt scale: `--space-1: 0.25rem` up to `--space-16: 4rem`. Section padding 4rem mobile, 6rem desktop.

- Mobile-first. Breakpoints: `<640px`, `640-1023px`, `>=1024px` from the flow doc.
- Gutter: `clamp(1rem, 4vw, 2rem)`.
- Grid: 4 columns mobile, 8 tablet, 12 desktop. Strain cards span 1 mobile, 1/2 tablet, 1/3 desktop.

## Motion and interaction defaults
- Micro-interactions: 150ms ease-out. Compare tray: 250ms ease-out.
- Animate only `transform` and `opacity`.
- Hover: accent darkens, links underline, cards border shifts. Hover is never the only affordance.
- Focus-visible: 2px `--color-focus-ring` ring, 2px offset.
- Active: pressed state uses `--color-accent-hover`; buttons move down 1px.
- Disabled: reduced opacity plus `disabled`/`aria-disabled`; never rely on color alone.
- `prefers-reduced-motion`: remove transitions and non-essential animation.

Interaction rules are expanded in accessibility.md.