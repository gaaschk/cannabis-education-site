# Strain library (f2): browse, search, filters

A static, data-driven educational reference. There are **no accounts and no sales** — this is an
informational guide, not a shop. All content is **educational only and is not medical advice**; every
page this feature renders carries the persistent disclaimer banner.

## Files

- `data/strains/indica.json`, `sativa.json`, `hybrid.json` — the strain content.
- `src/lib/library.js` — normalization, `[NEEDS SOURCE]` handling, facet derivation, in-memory search/filter, query read/write, compare slug parsing.
- `src/components/ui.js`, `src/components/filter-panel.js` — HTML fragments.
- `src/pages/library.js`, `detail.js`, `compare.js` — page renders.
- `src/build.js` — static build entry point.
- `src/styles.css` — plain CSS, no build step.
- `dist/` — build output.

## Strain entry shape

```json
{
  "name": "Blue Dream",
  "slug": "blue-dream",
  "type": "hybrid",
  "thc_range": { "min": 17, "max": 24 },
  "cbd_range": { "min": 0, "max": 1 },
  "summary": "Plain-language description.",
  "source": "Breeder listing, 2026",
  "aka": ["Blueberry Haze"],
  "effects": ["happy", "relaxed"],
  "flavors": ["blueberry", "sweet"],
  "terpenes": ["myrcene"]
}
```

Required: `name`, `slug`, `type` (`indica` | `sativa` | `hybrid`), `thc_range`, `cbd_range`, `summary`,
`source`. Optional: `aka`, `effects`, `flavors`, `terpenes`. A range is `{min, max}` or `null`; ranges
are always shown min–max, never as a single universal figure. Any missing or uncited field renders
`[NEEDS SOURCE]` — never guess a value. Effects, flavours and terpene names are hedged sensory reports,
and every entry carries a note that phenotypes vary.

## Adding a strain

1. Add one object to the matching file in `data/strains/` (`indica.json`, `sativa.json`, or `hybrid.json`).
2. Slugs must be unique **across all** files; the loader throws on duplicates and the build exits non-zero.
3. Run the build. No layout or template edits are needed — cards, detail pages, compare rows and facets are all derived from the data.

## Merge rule

The loader reads every `.json` file in `data/strains/` and concatenates the arrays into one list.
Facets (types, effects, flavours, THC-min buckets) are derived dynamically from that merged list.

## Build

```bash
node features/f2/src/build.js      # from the repo root
node src/build.js                  # from features/f2
```

Writes `dist/index.html`, `dist/strains/index.html`, `dist/strains/<slug>/index.html` per entry,
`dist/compare/index.html` (empty-selection state), and `dist/styles.css`. Exits non-zero on a data load
error. `dist/education/index.html` is not produced by this feature.

## Local preview

```bash
python3 -m http.server 8080 --directory features/f2/dist
# then open http://localhost:8080/strains/
```

Serve `dist/` as the server root: links are absolute (`/strains/<slug>/`, `/compare/`). Any static file
server works.

## Search, filters and compare

- Filtering is **client-side only**, in memory, with no server round-trip. The inline script mirrors the
  rules in `src/lib/library.js`: AND across facets, OR within a facet, case-insensitive search over
  name, aka, effects, flavors, terpenes and summary.
- Active filters are kept in the URL query (`q`, `type`, repeatable `effects` and `flavors`, `cbd`
  bucket id) via `history.replaceState`; the page restores them on load.
- A reset control clears all facets and returns to the full list. Zero matches show
  `No strains match your filters`.
- Compare lives at `/compare/?strains=slug-a,slug-b,slug-c`: at most three, extras are clamped with the
  message `Compare limited to 3 strains`, unknown slugs are dropped, and fewer than three prompts to add more.

## Notes and limits

- This feature was not run or tested in this environment.
- The THC bucket list in the inline script (`src/pages/library.js`) must be kept in step with
  `THC_BUCKETS` in `src/lib/library.js`.
- No medical efficacy, dosing or jurisdiction claims appear in the UI; citations come from the provided
  citable dataset and an education specialist reviews entries before publish.
