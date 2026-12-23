# Acceptance Criteria to Check Matrix

## Build Verification
- Verify `pnpm run verify` exits 0
- Content validation passes for all strain and education files
- Link checks: no broken internal links
- Schema compliance: strains.json and educationjson generated per spec
- Disclaimer text present in every generated page source

## Route Checks
- Home `/` renders disclaimer navigation to library and education
- `/strains` renders filtered list with search and filter chips
- Search with no matching results displays empty state
- Filter with no matching results displays empty state
- `/strains/<slug>` detail page renders strain data correctly
- `/education` renders basics, terpenes, misconceptions, legality, harm reduction
- Compare view functions: 1, 2, 3 strains selectable; 4+ caps at 3 with toast

## Content Schema Validation
- Every strain entry contains: slug name type effects thc_range (min/max|null) cbd_range (min/max|null) terpenes (array name note|null) flavours (string[]|null) description
- Type restricted to indica sativa hybrid
- Effects array labelled as commonly reported not measured
- Unsupported fields display [NEEDS SOURCE]
- Education sections array title content covering required topics basics terpenes misconceptions legality harm reduction

## Edge Cases
- Missing terpene flavour shows [NEEDS SOURCE]
- No search/filter matches empty state no error toast
- Compare 1 strain allows shows single comparison no toast
- Compare 2 strains allows shows comparison no toast
- Compare 3 strains allows shows comparison no toast
- Compare 4+ strains caps at 3 toasts Maximum 3 strains selected
- Broken internal link 404 page rendered disclaimer present
- Empty description placeholder text displayed
- Duplicate slug build error or entry rejected

## Accessibility
- Disclaimer banner role alert focusable first focusable element on page
- WCAG AA contrast ratio met for all text vs background verified via automated tool
- Keyboard focus visible on all interactive elements
- ARIA live region announces dynamic content e.g. compare toast
- Skip link present at top of page
- Page tags labelled correctly heading hierarchy H1-H3
- Commonly reported effects labelled as subjective in UI

## Regression Gate (Measurable Release Criteria)
- `pnpm run verify` exits 0
- 100% of generated pages contain disclaimer text (string search)
- No accessibility-critical violations (aXe-core critical rules score 0)
- Responsive layout holds at breakpoints 320px 768px 1024px 1440px (visual regression baseline tolerance <5px offset)
- All internal links resolve (link checker no 404s)
- strains.json and educationjson generated with correct schema and field types

## Negative and Failure Cases
- Search query returns no results empty state displayed no error toast
- Filter selection with no matching strains empty state displayed
- Malformed strain JSON entry build fails or entry marked [NEEDS SOURCE] not rendered to UI
- Strain entry missing required field schema validation error during generate
- Compare view with 0 strains selected toasts Select up to 3 strains to compare
- Internal link to non-existent strain slug 404 page disclaimer present
- Page accessed via unsupported browser layout breaks but core content and disclaimer remain visible progressive enhancement

## Observed Assumed Recommended Missing
- Observed build script structure exists pnpm workspace configured
- Assumed design tokens colour typography spacing available GBrain RAG integration not tested here
- Recommended add visual regression baseline images for breakpoints implement aXe automated test in CI
- Missing source dataset publication date and citation style approval (open questions from rules) review approval step before new strain files go live exact threshold for THC/CBD range rounding browser support matrix for unsupported browser test