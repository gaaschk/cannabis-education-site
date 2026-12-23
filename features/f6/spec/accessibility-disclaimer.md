# Disclaimer and accessibility requirements

## Visible disclaimer — every page
- Full-width banner above the first content element; non-collapsible; not hover-only.
- Always-visible text, never icon-only or tooltip-only: an educational, not-medical-advice statement plus a link to /disclaimer.
- Fallback: if the disclaimer content entry is missing or empty, the layout renders a built-in short banner — the banner cannot be blank.
- Owned by the layout; pages must not render their own disclaimer.
- Contrast >= 4.5:1 (WCAG 2.1 AA); visible without scrolling; no auto-hiding.

## Accessibility
- Landmarks: <header>, <nav aria-label="Primary">, <main>, <footer>, banner as <aside role="note" aria-label="Educational disclaimer">.
- Skip link to main content, visible on focus; logical tab order.
- Keyboard operable nav; visible focus rings (:focus-visible); no color-only cues; every link labeled; proper heading hierarchy; alt text for imagery.
- Targets >= 44px; no intrusive motion; respect prefers-reduced-motion; no auto-playing media.
- 404 and fallback pages carry the same shell (nav + banner + footer).
- [NEEDS SOURCE] markers in the UI are announced text, not color-only (not icon-only).

## Visible-disclaimer acceptance check
On every route (/, /library, /education, /disclaimer, 404): a non-collapsible banner is present in the first viewport, contrast-checked, with a link to /disclaimer; a page-level disclaimer render is rejected in review.
