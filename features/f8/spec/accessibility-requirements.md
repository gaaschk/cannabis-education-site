WCAG 2.1 AA Compliance
---------------------
- Contrast: 4.5:1 min for text & UI components; 3:1 for large text (>18pt) or UI components. Avoid color-only meaning.
- Focus ring: :focus-visible on all links, buttons, filter toggles, compare cards. Provide equivalent visible style; never remove without replacement.
- Skip link: Visually hidden, focusable, jumps to #main-content. Present on every page.
- Keyboard navigation: All functionality via keyboard alone. Tab follows DOM order. No traps; Esc/Tab navigates out of modals/drawers. Use aria-controls/aria-expanded where applicable.
- Reduced-motion: Honor prefers-reduced-motion. Disable non-essential animations, transitions, spinners. Critical loaders may stay but must not flicker/move sensitively.
- Touch targets: Minimum 44x44px hit area for buttons, filter chips, strain cards, compare add buttons. Increase spacing around small targets. No hover-only gestures; provide keyboard/tap equivalent.
- Hover-only interactions: Tooltips/overlays must also trigger on :focus-visible or dedicated activation key. Mobile: treat hover as tap.

Disclaimer Accessibility
- Text: "This is educational content, not medical advice."
- Announced by screen readers (ARIA live region or DOM flow).
- Meets contrast ratio. Present in page flow, not modal-only. Skip-able via skip link.

Form Fields & Inputs
- All controls have associated <label> or aria-label/aria-labelledby.
- Error messages programmatically linked via aria-describedby.
- Validation messages concise, non-promotional.

Content-Specific
- Strain image alt: cultivar name + "illustration" when decorative. When informative (e.g., trichome photo), concise content description.
- Compare table: summary caption for screen readers, e.g., "Compare [n] strains selected".
- Filter selections: indicated by both color and focusable selected toggle; aria-selected state.