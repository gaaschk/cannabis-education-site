# Rules: Accessibility & Interaction

WCAG 2.1 AA baseline
- Contrast: All text and UI components meet 4.5:1 minimum contrast ratio (3:1 for large text or UI components). Do not use color alone to convey meaning.
- Focus ring: Every interactive element (links, buttons, form controls, filter toggles, compare cards) receives a visible focus indicator via :focus-visible. Remove or customize only after providing an equivalent visible focus style.
- Skip link: Each page includes a visually hidden but focusable skip link (#main-content) that jumps past navigation to the primary content area.
- Keyboard navigation: All functionality is operable via keyboard alone. Tab order follows DOM order. No keyboard traps; users can navigate out of modals, drawers, and filter drawers using Esc or Tab. Provide aria-controls and aria-expanded where applicable.

Reduced-motion
- Honor the prefers-reduced-motion media query. Disable non-essential animations, transitions, and spinners when the user has set this preference. Critical loading indicators may remain but must not flicker or move in ways that could trigger motion sensitivity.

Touch targets
- Minimum 44 px × 44 px hit area for all touch‑able controls (buttons, filter chips, strain cards, compare add buttons). Increase spacing around small targets. Do not rely on hover‑only gestures (e.g., dropdowns that appear only on :hover); provide an equivalent keyboard‑activated or tap‑activated action.

Hover‑only interactions
- Any menu, tooltip, or overlay triggered on :hover must also be reachable via focus (:focus-visible) or a dedicated activation key. On mobile, treat hover as tap; do not design hover‑only navigation.

Disclaimer accessibility
- The educational disclaimer This is educational content, not medical advice. appears on every page, is announced by screen readers, and meets contrast requirements. It is not modal‑only; it is present in the page flow and can be skipped via the skip link.

Form fields & inputs
- All form controls have associated label elements or aria-label/aria-labelledby. Error messages are programmatically linked to the relevant field (aria-describedby). Validation messages are concise and non‑promotional.

Content‑specific edge cases
- [NEEDS SOURCE] labels are plain text, have sufficient contrast, and are announced as a note rather than an error.
- Compare view and filter controls are keyboard‑navigable; selected strains are indicated by both color and a focusable selected toggle.
- Strain image alt text provides cultivar name and strain illustration when decorative; when informative (e.g., trichome photo), alt text describes the image content concisely.

Assumptions
- The site is static‑generated from Markdown content; all HTML and CSS is authored once and applies globally.
- The layout components (Base, Nav, Disclaimer, Filters, Compare) are the single point where accessibility patterns are defined; downstream pages inherit them.
- THC/CBD ranges and terpene notes are presented as text; numeric values are marked up semantically (e.g., <var> or <span class="numeric">) so assistive tech can parse them.

Open questions for this feature
1. Should [NEEDS SOURCE] text be a standalone sentence or integrated into the strain description paragraph? How does a screen‑reader user distinguish it from the rest of the content?
2. Does the compare table need a summary caption for screen readers, and what text best conveys compare up to three strains?
3. Are there any third‑party widgets (e.g., image lazy‑load libraries) that may not honor prefers-reduced-motion; what is the plan to replace or polyfill them?
4. Should touch‑target minimums also apply to the mobile filter disclosure button, and what is the measured hit‑area after accounting for padding?