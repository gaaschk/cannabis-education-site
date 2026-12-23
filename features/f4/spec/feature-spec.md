# Compare View Spec (features/f4/spec/feature-spec.md)

## Routes
- `GET /compare` with query `ids` = comma-separated strain IDs (up to 3)
- Falls back to empty state if `ids` missing/empty

## Content Fields (from strains.json)
- `id`, `name`, `type`, `thc_range`, `cbd_range`, `terpenes`, `flavours`, `effects`, `description`, `source`

## Components
- Mobile/tablet: stacked cards (`CompareCard`)
- Desktop: comparison table with sticky header labels (`ComparisonTable`)
- EmptyState component for no/one valid strains
- DisclaimerBanner component (reused across site)

## Edge Cases (enumerated)
1. `ids` absent/empty → EmptyState with 'Add strains to compare' → 'Browse strains' link
2. >3 IDs → dedupe, keep first 3 in URL order
3. Duplicate IDs → dedupe to one column
4. Unknown IDs → silently ignored; if 0 valid → EmptyState
5. <2 valid unique IDs → selection-style EmptyState (one-strain card optional, prompts to add)
6. Missing optional field (e.g., terpene, flavour) → `[NEEDS SOURCE]` in that cell only
7. All fields missing → `[NEEDS SOURCE]` placeholder or neutral note
8. Compare view with 0 valid strains → full EmptyState

## Accessibility
- Keyboard-focusable elements, logical Tab order
- `role='table'` on comparison table, `aria-label='Strain comparison'`
- `[NEEDS SOURCE]` announced via `aria-live='polite'`
- Disclaimer banner: WCAG AA contrast, min 16px, screen-reader friendly
- Color not sole means of meaning

## Disclaimer
- Visible on every page: 'This content is educational and is not medical advice.'
- Fixed position or per-page, high contrast, accessible font size
- Links to full policy if needed

## Design Constraints
- No medical claims, no ranking, ranges not points, effects hedged, terpenes unconnected to effects
- Tone: modern, calm
- Data-driven: all fields from structured content; no hardcoded values