# Feature review: Library Browse with Search & Filters

Observed: static reading of files in this feature only. Nothing was run or tested; test claims are unverified.

## Findings

### 1. High — Compare view never renders selected strains
File: `src/build.js` writes `compare/index.html` with `comparePage.render(strains, '')`, and `src/pages/compare.js` parses slugs only at build time (`parseCompareSlugs(slugsParam)`). No client script reads `location.search` on `/compare/`.

Expected: `/compare/?strains=a,b,c` shows up to three strains side by side; a fourth is clamped with "Compare limited to 3 strains" (spec C1/C2/C3).
Actual: every "Compare" link in `src/pages/detail.js` (`/compare/?strains=...`) serves the same static empty-state page: "No strains selected to compare." The three-strain cap and clamp warning are unreachable in the browser.

Fix: emit a compare page shell that carries the serialized strain list plus an inline script reading `?strains=`, applying the existing cap, and rendering the table client-side; or pre-generate compare pages per selection. Keep the server-side `parseCompareSlugs` as the shared rule.

### 2. Medium — No 404 page, so broken/unknown strain URLs have no error state
Files: `src/build.js`, `src/pages/detail.js`.

`detail.js` contains a "Strain not found" branch for a null strain, but the build only calls `detailPage.render(strain)` for known slugs and never writes `dist/404.html`. Detail URLs also come from external query strings on the broken compare page.

Expected: an unknown `/strains/<slug>/` shows an in-site error state with a link back (negative case N4).
Actual: the static host's own default 404, outside the site shell, with no disclaimer banner.

Fix: write `dist/404.html` using the same `renderPage` shell and the not-found body, and configure the host's fallback if it supports one.

### 3. Medium — Cannabinoid facet covers THC only
File: `src/lib/library.js` (`THC_BUCKETS`, `filters.cbd`), `src/components/filter-panel.js`.

The facet is labelled "THC range (minimum)" and the parameter is named `cbd`, but the buckets filter `thc_range.min` only.

Expected: filtering on cannabinoid level includes CBD as well as THC (rules: "THC/CBD buckets").
Actual: a visitor cannot filter for CBD-forward entries such as Harlequin (THC 4–8%, CBD 8–12%); no CBD control exists.

Fix: add CBD bucket definitions and a separate facet/query key, keeping the bucket list in `CLIENT_SCRIPT` and `library.js` in step, or rename the existing control to THC so the UI does not imply CBD coverage.

### 4. Medium — Filters silently discarded when the script does not run
File: `src/pages/library.js` (`CLIENT_SCRIPT`),
`src/components/filter-panel.js` (`action="/strains/" method="get"`).

Expected: with JS disabled or the inline script failing, the visitor is told filtering is unavailable.
Actual: submitting the form reloads `/strains/` and the server-rendered page ignores the query, showing the full list with no indication that the filters were dropped. Because the script also exits early on `if (!strains.length) return;`, a serialization failure yields the same silent full list.

Fix: add a `<noscript>` notice explaining the page requires JavaScript for filtering, and ensure a script failure leaves a visible message rather than an unfiltered list.

### 5. Low — Absent optional `aka` is flagged as missing source
Files: `src/lib/library.js` (`aka: aka.length === 0`), `src/pages/detail.js`, `src/pages/compare.js`.

Expected: `[NEEDS SOURCE]` marks fields that should carry a citable value but lack one.
Actual: entries with no alias (e.g. Northern Lights, Master Kush) show `[NEEDS SOURCE]` under "Also known as", implying unsourced data where no claim is being made. The same pattern applies to `terpenes` where a cultivar simply has no listed terpenes.

Fix: treat `aka` as optional and omit the row (or show "None listed") when empty; reserve `[NEEDS SOURCE]` for required sourced fields and fields the entry explicitly leaves blank.

## Missing / assumed
- No `package.json` in this feature, so the test doc's `npm run build` gate does not exist; the documented `node src/build.js` is the only build path.
- `data/strains.json` (legacy flat schema, string ranges) sits beside `data/strains/` and is ignored by the loader; edits there will not appear in the build.
- The `/education` page and education links are owned elsewhere and absent here; the disclaimer appears on every page this feature emits.

## Verdict
CHANGES REQUIRED
