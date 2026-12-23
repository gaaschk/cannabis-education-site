# Verification Guide

Run these commands in order:

1. pnpm install
2. pnpm run content:lint   # validates schemas, vocab, sources, [NEEDS SOURCE], entry count
3. pnpm run build          # astro build -> dist/ + public/data/strains.json
4. pnpm exec tsc --noEmit
5. pnpm test
6. pnpm run check:disclaimer   # fails if any dist/ HTML lacks footer string
7. pnpm run check:links     # verifies no broken inbound links
8. pnpm run verify         # runs all above in order
9. pnpm run check:responsive # manual verification at 320, 768, 1024, 1440

## Ordered build list

1. Education Markdown files (5) — content/education/*.md (basics, terpenes/flavour/effect, misconceptions, age and legality, harm reduction)
2. Strain Markdown entries (min 5, target 40-60) under content/strains/, plus vocabulary files in content/vocab/ (effects.txt, flavors.txt, terpenes.txt)
3. Base.astro layout — owns the disclaimer footer; pages cannot opt out
4. Disclaimer assets — src/lib/disclaimer.ts (DISCLAIMER_V1 constant) and src/components/Disclaimer.astro (footer / strain-inline / education-inline variants)
5. scripts/build-index.ts — writes public/data/strains.json (items + facets + vocab); the only file the client fetches
6. pnpm run content:lint — schema, vocabulary, sources, [NEEDS SOURCE], and entry count gate
7. pnpm run build — astro build -> dist/ + public/data/strains.json
8. pnpm run check:disclaimer and pnpm run check:links — footer string present in every dist HTML file; no broken inbound links
9. pnpm run verify — runs the full gate in order
10. Deploy dist/ to the CDN (redeploy = rollback)

Nothing is deployed until step 8 passes; step 9 is the final gate, not a suggestion.

## Responsive breakpoints

Mobile-first, three steps:

- <640px — single column; filter controls collapse into a disclosure; compare renders as stacked cards rather than a table
- 640–1023px — two-column strain cards; compare still stacked
- >=1024px — three-column strain cards; persistent left filter rail; compare as a table with a sticky label column

Touch targets >=44px, body text >=16px, no hover-only affordances. Verified manually with pnpm run check:responsive at 320, 768, 1024, and 1440 (confirm no horizontal scroll at each width).

Edge cases covered:
- Missing terpene/flavour fields show [NEEDS SOURCE]
- No search/filter matches displays empty state
- Compare view handles 1, 2, or 3 strains; ignores excess IDs
- Body word count 60-120 enforced by content:lint
- Effect/terpene/flavour outside vocabulary excluded from build
- Renamed strain files broken by _redirects lint

This guide describes an educational, non-commercial site. It is not medical, legal, or regulatory advice; nothing in it is diagnosis or dosing guidance.
