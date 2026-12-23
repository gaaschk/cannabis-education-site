> Superseded 2026-12-23: describes the old `features/f2` loader. See `architecture.md`, Interfaces.

# Content schema

**Basis:** read from `features/f2/src/lib/library.js` (strains) and `features/f5/src/lib/education.ts` (education). No run. Fields not listed do not exist in these loaders.

## Strain entry (object in `features/f2/data/strains/*.json`)

| Field | Type | Required | Notes |
|---|---|---|---|
| `name` | string | yes | Loader throws if missing; card title. |
| `slug` | string | yes | Unique across all files; URL `/strains/<slug>/`. |
| `type` | `indica` / `sativa` / `hybrid` | expected | Botanical shorthand, not a regulated classification; unknown values still render and appear after the known three in the facet. |
| `thc_range` | `{min, max}` numbers or `null` | no | Rendered min–max as a typical range. Missing, non-numeric or `min > max` becomes null and shows `[NEEDS SOURCE]`. |
| `cbd_range` | same | no | Same handling. |
| `summary` | string | yes in practice | Plain language, no medical claims; empty shows `[NEEDS SOURCE]`. |
| `source` | string | no | Citation for ranges/notes; empty shows `[NEEDS SOURCE]`. No citation style is defined. |
| `aka` | string[] | optional | Alternate names; searched. Empty sets `needsSource.aka` and shows `[NEEDS SOURCE]` (flagged defect). |
| `effects` | string[] | no | Subjective; UI labels them commonly reported. Empty shows `[NEEDS SOURCE]`. |
| `flavors` | string[] | no | Sensory notes. |
| `terpenes` | string[] | no | Aroma association, not effect evidence. |

No loader reads `content/vocab`; token validation is *absent* here. *Observed conflict:* f1's spec says out-of-vocab tokens fail validation and `min > max` is rejected; f2 does neither. *Recommended:* one rule, one error.

Ranges render `min–max` in `ui.js`, `detail.js`, `compare.js`; missing optional fields show `[NEEDS SOURCE]`; cards carry the phenotype note and the disclaimer banner.

## What derives from the data

- **Facets:** built at render from the merged list — types in fixed order, effects/flavours tallied and count-sorted. Tags in ≥25% of entries are labelled “Commonly reported …”, otherwise “Some users report …”. Adding a tag creates its facet; no template change.
- **Cannabinoid facet:** `THC_BUCKETS` on `thc_range.min`: under 15, 15 to under 20, 20+. The query key is `cbd` and the label is “THC range (minimum)”; no CBD filter exists.
- **Search:** case-insensitive substring over `name`, `aka`, `effects`, `flavors`, `terpenes`, `summary`. AND across facets, OR within a facet. Zero hits: “No strains match your filters”.
- **Compare:** `parseCompareSlugs` trims, dedupes, clamps to three. *Observed limitation:* the build calls it with `''`, so `/compare/` is emitted empty and no client script reads `?strains=`; compare links land on the empty state.

## Education frontmatter (`features/f5/markdown/education-*.md`)

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | yes | Missing throws. |
| `order` | number | yes | Ascending; slug breaks ties. |
| `section` | `basics`, `terpenes`, `misconceptions`, `legality`, `harm-reduction` | yes | Invalid throws. |
| `sourceNote` | string | optional | Shown muted; pending citations recorded here. |

Body supports only `##`/`###` headings, paragraphs, `-`/`*` lists and `>` quotes; other Markdown is not rendered (`features/f5/review-defects.md`). `[NEEDS SOURCE]` is preserved in HTML.

## Open — do not infer

Source dataset and publication date, effect-tag adjudicator, review sign-off, and citation style are unanswered in the rules files. Data files carry only free-text `source`.
