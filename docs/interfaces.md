> Superseded 2026-12-23 by `architecture.md` (modules and interfaces) and `spec.md` (checks). Kept for reference.

# Interfaces and verification

## Shared disclaimer contract

`src/components/Disclaimer.astro`. The only prop is `variant: 'footer' | 'strain-inline' | 'education-inline'`. There is **no text prop**: copy lives in one constant, `src/lib/disclaimer.ts` (`DISCLAIMER_V1`), so a wording change is one file and a rebuild.

`Base.astro` renders `variant="footer"` on every page and pages cannot opt out — the layout owns it, not the page. Strain detail pages add `strain-inline` above the description: labels are shorthand, ranges are not points, effects are commonly reported, terpene evidence is early. Education pages add `education-inline`: educational only, laws vary by jurisdiction, not medical advice.

Checked by `pnpm run check:disclaimer`, which fails if any HTML file in `dist/` lacks the footer string, plus a snapshot test on the constant.

## Build-time data contract

`scripts/build-index.ts` writes `public/data/strains.json` — the only file the client fetches.

```
{ "version": 1, "generated": "<iso>",
  "vocab": { "effects": [], "flavors": [], "terpenes": [] },
  "facets": { "type": [], "effect": [], "flavor": [], "thcBuckets": [] },
  "items": [ { id, name, aka, type, effects, terpenes, flavors,
               thcMin, thcMax, cbdMin, cbdMax, summary, url } ] }
```

- **Filter** reads `items` and `vocab`; counts are computed at build so the client never recalculates. THC is bucketed (0–10, 10–20, 20+) rather than slider-driven — simpler, and it matches how ranges are presented.
- **Search** is a client-side token match over `name`, `aka`, `effects`, `flavors`, `terpenes`, `summary`. Swap in Pagefind or Fuse later if the library grows; the JSON shape is the stable seam.
- **Compare** reads ids from the URL (`/compare/?ids=a,b,c`), keeps the first three, ignores the rest. URL state, no cookies or storage: shareable and refreshable with no client state library. Tradeoff is long URLs; acceptable at three slugs.

## Commands

```
pnpm install
pnpm run content:lint     # schema, vocabulary, sources, [NEEDS SOURCE], entry count
pnpm run build            # astro build → dist/ + public/data/strains.json
pnpm exec tsc --noEmit
pnpm test
pnpm run check:disclaimer
pnpm run check:links
pnpm run verify           # all of the above, in order
pnpm run check:responsive # manual verification of breakpoints (320, 768, 1024, 1440)
```

## Requirement → check

| Requirement | Check |
|---|---|
| 40–60 entries, addable without touching layout | `content:lint` prints the count; add a file, rebuild, no template diff |
| Filter by type / effect / cannabinoid / flavour | Unit test over facet maths; manual pass at 320/768/1280 |
| Search | Fixture test: name, flavour and terpene queries each return the entry |
| Compare ≤3 | Five ids render three; zero ids shows the empty state |
| Disclaimer everywhere | `check:disclaimer` |
| Responsive, no horizontal scroll | Manual at 320, 768, 1024, 1440 |
| Education section navigable | `order` field drives nav; link check covers all pages |
