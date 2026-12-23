# Rules: Responsive Layout (Cannabis Education)

## Breakpoints
- Mobile (<640px): strain cards stack vertically, one per row. Filters collapse into a <details> disclosure. Compare view stacks cards full-width with prev/next navigation.
- Tablet (640-1023px): two-column grid. Filter rail condenses into a top bar or slide-out. Compare view shows two cards side-by-side or stacked per orientation.
- Desktop (>=1024px): three-column grid. Persistent filter sidebar. Compare view presents a table with sticky label column and effect/THC/CBD rows; [NEEDS SOURCE] tags remain readable.

## No Horizontal Scroll
- Grid container max-width: 100%; overflow-x: hidden.
- Card content wraps vertically only. Long strings ellipsized if they threaten stability; never forced horizontal.
- Card images: width: 100%; height: auto; max-height: 120px; object-fit: cover.

## Disclaimers & [NEEDS SOURCE]
- Always fully visible and legible at all breakpoints. Text scales via clamp() but never below 14px; WCAG AA contrast (4.5:1) maintained.
- [NEEDS SOURCE] tags never hidden by collapsed sidebars or transitions; always in card footer beside effect tags.
- Disclaimer "This is educational content, not medical advice." appears in persistent footer band, never truncated.

## Interaction & Touch
- Interactive elements: min 48px height, 44px width. Focus ring visible on keyboard at every breakpoint.
- prefers-reduced-motion disables non-essential layout animations; layout shifts on toggle avoided; transform-based where possible.

## Edge Cases
- Missing strain data: placeholder image (consistent aspect ratio), [NEEDS SOURCE] in grey, ellipsized summary.
- No-filter matches: centered empty state with reset button; grid integrity preserved.
- Compare view with 1-2 IDs: load available strains; 1 card shows compare CTA; 2 cards stack (mobile) or table (desktop).

## Assumptions
- Breakpoints 640px/1024px align with design system.
- Authored copy stays within ranges that dont break grid without intentional truncation.
- [NEEDS SOURCE] tags are 1-3 words, fit on one line in card footer.
- Compare IDs come via URL query; layout adapts to count.

## Open Questions
- Compare table switch point: exact 1024px viewport or container-based?
- Education pages: same breakpoints, or different sequence?
- Placeholder imagery selector and aspect-ratio constraints?
- Filter state persistence across breakpoint resizes without layout jitter?
- Server-side rendered breakpoints for SEO vs client media queries?