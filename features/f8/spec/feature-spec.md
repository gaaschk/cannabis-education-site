Feature Spec: Accessibility & Interaction
===============================

Routes & URLs
- / : Home with strain grid, education section, persistent disclaimer
- /strains : Browse, filter, search strain list
- /strains/[slug] : Single strain detail page
- /compare : Compare up to 3 strains side-by-side (selected via chips or list)
- /about : Cannabis basics, terpenes, misconceptions, legality, harm reduction
- All routes include skip link #main-content and bottom-of-page disclaimer

Content Fields (from strain Markdown front-matter)
- strain_name, type (indica/sativa/hybrid), thc_range, cbd_range (min/max or text)
- terpenes[] (optional), flavors[] (optional), effects[] (optional)
- description (plain language)
- image_alt (optional)
Education section uses heading/body markup from content files.

Shared Components & Tokens
- Base: prefers-reduced-motion root class, semantic numeric markup
- Nav: skip link, focus-visible outlines, keyboard tab order
- Disclaimer: always in flow, contrast-compliant, screen-reader announcement
- FilterChips: 44x44px min hit area, aria-controls/expanded, keyboard-activated
- CompareCards: selected indicated by color + focusable toggle, keyboard-navigable
- Tokens: contrast-checked palette, 4px/8px spacing, reduced-motion utility

Edge Cases & Write Boundaries
See spec/edge-cases.md and spec/accessibility-requirements.md.

Do NOT modify: content/*.md, layouts/BaseLayout.vue (inherits patterns), package.json