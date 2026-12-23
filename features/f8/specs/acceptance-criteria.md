## Acceptance Criteria to Check Mapping

- **AC1** (Skip link): Implement using test script that programmatically focuses the skip link element (selector `[href^="#main-content"]`) and asserts `document.activeElement.id === "main-content"` after click. Reference: github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md#skip-link-pattern.

- **AC2** (Focus ring): Use a headless Chrome script that cycles focus via `keydown` events and captures computed style of `:focus-visible` for each interactive element. Assert `outline-color` and `outline-width` are non‑zero. Reference: same specorator.md focus‑ring section.

- **AC3** (Touch targets): Run a viewport screenshot analysis with `npm run measure-touch-targets` which reports min dimensions; fail if any chip/card < 44px. Reference: specorator.md touch‑target guideline.

- **AC4** (Reduced‑motion): Set `prefers-reduced-motion: reduce` media query via DevTools emulation; verify that `transition` and `animation` durations compute to 0s or are removed. Reference: specorator.md reduced‑motion clause.

- **AC5** (Disclaimer accessibility): Scrape page HTML for the exact disclaimer string; run an automated contrast check (e.g., `lc-contrast`) against the disclaimer background; confirm `aria-live="polite"` is present. Reference: specorator.md disclaimer‑accessibility.

- **AC6** (Filter chips keyboard): Simulate tab order through the chip group; after each tab, read `aria-selected` and `aria-controls` attributes; they must be `true`/`false` and point to the correct list ID. Reference: specorator.md filter‑chip patterns.

- **AC7** (Compare view dynamic caption): After selecting n strains (n=1,2,3), query the DOM for the caption element (e.g., `[aria-live="polite"]` or specific `role="status"`); assert text matches "Compare ${n} strain${n===1?'':'s'} selected". Empty slots contain a button with text "Add a strain" that is focusable and has `aria-disabled="false"`. Reference: specorator.md compare‑view patterns.