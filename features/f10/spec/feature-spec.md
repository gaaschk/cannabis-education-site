# Feature Specification: Cannabis Strains Education Site

## Routes & URLs
- / home with featured strains + education intro
- /strains library with filters, search, facet counts, cards
- /strains/[slug] strain detail with inline disclaimer
- /compare?ids=a,b,c compare view (max 3 IDs rest ignored)
- /education/[slug] 5 education pages (basics terpenes misconceptions legality harm reduction)

## Content Fields Consumed
Strains: id name aka type effects (1-5) thc (min/max or null) cbd (min/max or null) terpenes flavors summary<=160chars sources[] status updated Education title summary order (nav sort) sources[] status updated Vocab from content/vocab/*.txt

## Shared Components & Tokens
- Disclaimer.astro variants footer strain-inline education-inline Copy in lib/disclaimer.ts (DISCLAIMER_V1) Base.astro mandates footer pages cannot opt out
- Tokens per docs/architecture.md mobile-first breakpoints <640/640-1023/>=1024px touch >=44px body >=16px no hover-only

## Files: Create vs Modify
Create (under features/f10/) spec/feature-spec.md lib/disclaimer.ts scripts/verify.md up to 60 content/strains/*.md 5 content/education/*.md Disclaimer.astro build-index.ts (repo assumed configured) Must NOT modify docs/architecture.md docs/content-schemas.md docs/interfaces.md features/f10/rules-cannabis-education-specialist.md

## Edge Cases
1. Missing terpene/flavour: shows -- / [NEEDS SOURCE]
2. No search/filter matches: No strains match your selection
3. Compare <3 strains: render available; 0 shows empty state prompt
4. Compare >3: first 3 IDs used excess ignored
5. thc/cbd null + status reviewed: build fails must populate or demote to draft
6. Body word count 60-120 content:lint error
7. Effect/terpene/flavour outside vocabulary schema excludes entry
8. Renamed strain file: breaks inbound links handled via _redirects linted CI

## Accessibility & Disclaimer
- check:disclaimer CI fails if any dist HTML lacks DISCLAIMER_V1 footer
- Strain-inline: Labels shorthand; ranges not points; effects commonly reported; terpene evidence early
- Education-only: Educational only; laws vary by jurisdiction; not medical advice
- Keyboard navigable aria-labels WCAG AA contrast focus outlines
- Responsive per breakpoints; touch targets >=44px

## Ordered Build List
1. Education Markdown files (5)
2. Strain Markdown entries (min 5 target 40-60)
3. Vocab text files
4. Base.astro layout
5. lib/disclaimer.ts constant
6. Disclaimer.astro component
7. scripts/build-index.ts
8. pnpm run content:lint
9. pnpm run build
10. pnpm run check:disclaimer
11. pnpm run check:links
12. pnpm run verify
13. Deploy dist/ to CDN