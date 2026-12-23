# Architecture: public strain education site

2026-12-23. Describes the code in `src/`. Requirements are in `spec.md`. The earlier design (Markdown per strain, `strains.json`, pnpm checks that never existed) is in git history.

## Modules

| Module | Responsibility | Depends on |
|---|---|---|
| `src/data/{indica,sativa,hybrid}.json` | Strain records | - |
| `src/content/education/*.md` | Article text | - |
| `src/content.config.ts` | Loads and validates both collections; fails the build on bad data | data, content |
| `src/lib/library.js` | Pure functions and shared constants; no DOM, no Node APIs | - |
| `src/layouts/Base.astro` | Document shell, skip link, disclaimer, navigation | lib, `styles.css` |
| `src/pages/**` | One route each; renders collections through `Base` | layout, lib |
| `test/library.test.js` | Unit tests for lib | lib |
| `scripts/verify.js` | Gate over `dist/`: disclaimer, links, banned phrases, 404 | lib (`DISCLAIMER`) |

## Data flow

```
data/*.json ----\
                 content.config.ts (Zod) --> pages --> Base --> dist/*.html --> verify.js
content/*.md ---/
browser: /strains/  reads the inline JSON and hides cards using matches()
         /compare/  reads ?strains= and unhides prerendered cards using parseCompare()
```

Nothing is fetched at run time. Data is changed by editing a file and rebuilding.

## Interfaces

**Strain record** (`strains` collection, id = `slug`)

| Field | Type | Missing |
|---|---|---|
| `name`, `summary` | non-empty string | build fails |
| `slug` | `[a-z0-9-]+`, unique | build fails |
| `type` | `indica`, `sativa`, `hybrid` | build fails |
| `thc_range`, `cbd_range` | `{min,max}`, 0-100, `min <= max`, or null | null |
| `source` | string or null | `[NEEDS SOURCE]` |
| `aka`, `effects`, `flavors`, `terpenes` | string[] | `[]` |

**Education entry** (id = file name): frontmatter `title` (string), `order` (number), optional `sourceNote`.

**`lib/library.js`**

- `DISCLAIMER: string`, `MAX_COMPARE = 3`, `THC_BUCKETS: {id,label,min,max}[]`
- `matches(strain, {q, type, effects[], flavors[], thc}) -> boolean`: AND across facets, OR within one; a bucket tests `thc_range.min` in `[min, max)`
- `parseCompare(search, known?) -> {slugs, clamped}`: comma or repeated `strains`, deduplicated, unknown slugs dropped when `known` is given, first three
- `formatRange(range) -> string`

**`Base.astro`**: prop `title`; default slot.

**Routes:** `/`, `/strains/`, `/strains/<slug>/`, `/compare/?strains=a,b,c`, `/education/`, `/education/<file>/`, `/disclaimer/`, `404.html`. Served from the domain root.

## Decisions

See [`adr/`](adr/README.md). Running and changing the site: [`sop.md`](sop.md).

## Known limits and risks

- Filter state is not kept in the URL.
- Vocabulary is not enforced: any effect, flavour or terpene string is accepted.
- Every library visit downloads all strain records inline; fine at 45.
- Ranges can read as dosing guidance; mitigated by the range caveat.
- Figures cite breeder listings; this blocks publishing.
- Indica and sativa are labels that do not predict effects; the pages say so on strain detail only.
- Renaming a slug breaks inbound links; there is no redirect list.
