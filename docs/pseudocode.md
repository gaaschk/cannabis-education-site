# Pseudocode: core logic and checks

2026-12-23. Covers every requirement in `spec.md`. "build" is `src/content.config.ts` and `src/pages`; the list of checks at the end shows what is still manual.

## Load data (D1, D3, D4)

```
all = indica + sativa + hybrid
if two records share a slug: fail build
for record in all:
    require name, summary non-empty; slug matches [a-z0-9-]+; type in {indica, sativa, hybrid}
    for r in (thc_range, cbd_range):
        r = null if absent; else require 0 <= r.min <= r.max <= 100 or fail build
    source = record.source or "[NEEDS SOURCE]"
    aka, effects, flavors, terpenes = value or []
emit one detail page per record                      # D4: count >= 40
D3 (manual): for record with a range: source names an owner-approved dataset and date
```

## Show missing data (D2, S1, P2)

```
formatRange(r)  = r ? "min–max%" : "[NEEDS SOURCE]"
listOrMarker(v) = v empty ? "[NEEDS SOURCE]" : v
detail(s):  name, type ("a label, not a measurement"), summary,
            formatRange(thc), formatRange(cbd), range caveat,
            listOrMarker(effects, flavors, terpenes); aka only if present; source; compare link
library, compare: range caveat once above the figures
library card: name, type, ranges, summary, listOrMarker(effects, flavors)
```

## Filter (L1, L2, L3)

```
matches(s, q, type, effects, flavors, thc):
    if type set and s.type != type: false
    if effects set and none of them in s.effects: false      # OR within a facet
    if flavors set and none of them in s.flavors: false
    b = bucket(thc)                                          # under-15, 15-19, 20-plus
    if b and not (s.thc_range and s.thc_range.min < b.max and s.thc_range.max >= b.min): false
    text = lower(name, aka, effects, flavors, terpenes, summary)
    return text contains lower(trim(q))

on load, input, or reset (reset: after the form has cleared):
    for s: card(s).hidden = not matches(s, form)
    count = "Showing n of N strains"
    "No strains match your filters".hidden = n > 0
```

## Compare (C1, C2, C3)

```
parseCompare(url, known):
    ids = every `strains` value, split on ",", trimmed, blanks and unknown ids dropped, deduplicated
    return first 3, clamped = len(ids) > 3
page:
    cards = [card(id) for id in slugs]
    unhide cards in URL order; preselect the form
    empty state.hidden = cards not empty;  limit notice.hidden = not clamped
entry: the form submits strains=a&strains=b&strains=c; the detail link sends strains=<slug>
```

## Articles (E1, E2)

```
list = articles sorted by order; one page per article
E2 (manual): each factual claim has a citation or [NEEDS SOURCE]
```

## Every page (P1, A1, A3, P3)

```
Base(title, body): skip link -> disclaimer (16px, before main) -> nav -> main(body)
CSS: visible focus ring; controls >= 44px; reduced motion disables smooth scrolling
```

## Gate over dist/ (P1, P4, P5)

```
errors = []
if no 404.html: error
for page in dist/**/*.html:
    if DISCLAIMER not in page: error
    if page matches BANNED: error
    for url in root-relative href and src: if no file (or dir/index.html): error
exit 1 if errors
```

## Checks and where they live

```
D1: test/schema.test.js rejects bad records
D2, S1: for each strain page: all fields present; a null or empty field shows the marker
D4: count(dist/strains/*/index.html) >= 40
L3, C1-C3: in a browser: no match, reset, four ids, unknown id, none, form, detail link
E1: index order equals sorted `order`
P2: library, compare and each detail page contain the caveat
A2, A3: test/e2e: axe, and targets >= 44px at 375 and 1440
A1, P3, reduced motion (manual): tab through; measure banner contrast
R1: at 375, 768, 1440 no overflow
```

Already automated: R2 (`test/e2e/layout.test.js`) and B1 (`.github/workflows/ci.yml`).

## Found while writing this (fixed in task t7; the Compare section above predates it: unknown ids are now dropped before the limit)

- **C1:** `parseCompare` takes the first three ids before unknown ones are dropped, so `?strains=nope,a,b,c` shows two strains and the limit notice.
- **R2:** the library grid is `auto-fill, minmax(17rem, 1fr)`, so by calculation it reaches three columns near 890px, below the required 1024px. Not yet measured.
