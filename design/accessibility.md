# Accessibility and Interaction Spec

Targets are implementation requirements; they follow WCAG 2.1 AA. Automated checks do not replace manual keyboard, zoom, and screen reader passes.

## Contrast targets
- Body, captions, tags: >=4.5:1 against their background.
- Large text (>=24px, or >=19px bold): >=3:1.
- Non-text UI (borders, focus ring, input edges): >=3:1.
- Selected chips and `[NEEDS SOURCE]` text meet 4.5:1, not just 3:1.
- Disabled controls are exempt from contrast, but must not be conveyed by opacity alone; use `disabled`/`aria-disabled`.

## Touch target size
- Minimum 44x44 CSS px for every interactive target.
- Inputs are 48px high.
- Adjacent targets have at least 8px space unless one parent is the target.
- Compare tray respects safe-area insets.

## Focus and keyboard
- Visible focus: 2px `--color-focus-ring` ring, 2px offset, on `:focus-visible`.
- Skip link `Skip to main content` on every page.
- Tab order matches visual order.
- Filter chips: Tab to each, Space toggles. Keep simple, no roving tabindex.
- Mobile filter disclosure: `aria-expanded` on button, `aria-labelledby` on region.
- Search: Enter submits; Escape clears and restores focus.
- Compare tray: no focus trap; controls are normal links/buttons.
- Table uses native table semantics; stacked mobile cards get appropriate group labels.
- Disclaimer uses `role="note"` and stays in reading order.

## Motion rules
- Transitions: 150ms for micro-interactions, 250ms for tray; animate `opacity` and `transform` only.
- `prefers-reduced-motion: reduce`: no transition, no animation, no auto-moving elements; disclosure toggles instantly.
- No parallax, auto-scroll, or pulsing beyond a minimal status indicator; if loading is shown, add a textual `role="status"`. This static site should not need spinners.
- Hover is never the only signal; every action is keyboard reachable.

## Screen mapping
- Home: hero display type, primary library link, footer disclaimer.
- Library: strain cards, search, chips/selects, disclosure, empty states.
- Strain detail: article prose, inline disclaimer, tags.
- Compare: tray, table (desktop) / stacked cards (mobile), empty state.
- Education: article prose, inline disclaimer, `[NEEDS SOURCE]` warnings.

## Open items
- Validate final palette pairs against contrast goals as a token test.
- Domain-reviewed copy for disclaimers and `[NEEDS SOURCE]`.
- Check focus visibility on every surface: cards, chips, table cells, tray.