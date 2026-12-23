# Reusable Components

Requirement-level specs mapped to screens. All controls min height 44px. These are recommendations pending QA.

## Strain card (Library, Compare)
- `article` in `ul/li`; name is stretched link to `/strains/<id>`.
- Content: name, type badge, summary, effect tags, THC/CBD or `[NEEDS SOURCE]`.
- Hover: border becomes `--color-border-strong`; no floating shadow. Focus ring on link.

## Search field (Library)
- `form role="search"`, visible label `Search strains`.
- Input 48px, border `--color-border-strong`, placeholder `Search name, effect, flavour...`.
- Clear button 44x44 appears only with value, labelled `Clear search`; Enter submits.
- Empty result uses `role="status"`.

## Filter chips and selects (Library)
- Chips are toggle buttons with `aria-pressed`; selected = `--color-accent-soft-bg` background, check icon.
- Native selects with visible label, 48px height. Use either chips or selects for one facet on one viewport, not both.
- Mobile filters sit in a labelled disclosure with `aria-expanded`.

## Compare tray (all screens)
- Fixed bottom, `role="region"`, labelled `Compare tray`.
- Shows up to 3 selected names, remove buttons 44x44, and `Compare` link to `/compare/?ids=...`.
- Hidden when selection empty; page gets bottom padding equal to tray height.
- Include safe-area inset padding on mobile.

## Comparison table (Compare)
- Desktop `>=1024px`: table with sticky first column. Row headers are traits; column headers are strain links.
- Rows: type, effects, THC, CBD, terpenes, flavours, description.
- Missing source renders `[NEEDS SOURCE]` in `--color-warning`.
- Mobile/tablet: stacked cards with same labels; no table.
- Empty: `No strains selected to compare.` + `Browse strains` link.

## Education article prose (Education)
- Max 65ch. Body paragraphs spaced 1.5rem.
- Links underlined with `--color-accent`.
- Definition callout uses `role="note"`; `[NEEDS SOURCE]` uses warning color.

## Disclaimer banner (all pages)
- Layout-owned component; one copy constant, no per-page text prop.
- Footer variant on every page, not dismissible, `role="note"`, muted background.
- Inline variants share the same constant and use small text.

## Empty states
- Library filters: `No strains match your filters` + `Reset filters`.
- Search: `No results for '<query>'` + `Clear search`.
- Compare: `No strains selected to compare` + `Browse strains`.
- Dynamic empty results use `role="status"`.