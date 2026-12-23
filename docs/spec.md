# Specification: cannabis education site

2026-12-23, mission msn_52f59f769a5d7576e9bac314, task t2. Derived from `features.md`, `content-review.md`, `disclaimer-visibility.md` and `release/release-plan.md`. Where this differs from `features.md`, the difference is listed under Deviations.

**Scope:** a static Astro site for reading about cultivars. No accounts, checkout, sales, server or database.

**Check:** `V` = `pnpm run verify` asserts it today. `T` = needs an automated test that does not exist yet. `E` = `pnpm run test:e2e` asserts it. `CI` = the CI run shows it. `M` = manual check in a browser.
**Status** is as of 2026-12-23 after independent validation (`validation.md`). `met`, `unchecked`, `not met`.

## Requirements

| ID | Requirement | Acceptance criterion | Check | Status |
|---|---|---|---|---|
| D1 | Strain data is validated | A duplicate slug, unknown type, `min > max`, value outside 0-100 or empty name or summary makes `pnpm run build` exit non-zero | V (rules) | met |
| D2 | Missing data is visible | For a strain with a null range or empty effects, flavours or terpenes, its detail and compare views show `[NEEDS SOURCE]` | M | met: all 45 compared by the validator |
| D3 | Figures have a source | Every strain with a THC or CBD range has a non-empty `source` naming a dataset and date the owner has approved | M | not met: breeder and seed-bank listings; owner keeps them for now, blocks publishing |
| D4 | Library size | The build emits one detail page for each of at least 40 strains | T | met: 45 |
| L1 | Search | A query matches name, aka, effects, flavours, terpenes and summary, ignoring case | V | met |
| L2 | Filters | Type, effect, flavour and THC bucket (any part of a range) combine with AND across facets and OR within one | V + E | met |
| L3 | Empty and reset | No match shows "No strains match your filters"; Reset restores all entries | T | met in browser |
| S1 | Detail page | Each page shows name, type, summary, THC, CBD, effects, flavours, terpenes and source | M | met: all 45 checked by the validator |
| C1 | Compare selection | `/compare/?strains=a,b,c,d` shows a, b, c in that order and a limit notice; unknown slugs are ignored | V (parsing) + T (page) | met: unit test for unknown slugs |
| C2 | Compare entry | A strain can be chosen from the compare form and from a detail page link | M | met |
| C3 | Compare empty | With no selection, "Add strains to compare" and a link to the library are shown | T | met in browser |
| E1 | Education | Four articles are listed in `order` and each has a page | M | met |
| E2 | Unsupported claims | Every claim without a citation carries `[NEEDS SOURCE]` | M | met after added markers |
| P1 | Disclaimer | Every emitted HTML file, including 404, contains "This content is educational only and is not medical advice. Laws vary by jurisdiction." | V | met |
| P2 | Range caveat | Pages showing THC or CBD figures (library, detail, compare) say they are ranges, not guarantees or dosing guidance | T | met by source inspection |
| P3 | Banner is readable | Banner text is at least 16px, contrast at least 4.5:1, placed before main content | M | met: 16px, contrast 14.6:1 |
| P4 | Wording | No emitted HTML matches the banned list in `scripts/verify.js`; no dosing instructions | V + M | met; the list is a heuristic and does not catch every wording |
| P5 | Links | No internal `href` or `src` points to a missing file | V | met |
| A1 | Keyboard | Every control is reachable and operable by keyboard with a visible focus ring; a skip link is first | M | met in headless Chrome; not tried by a person |
| A2 | Automated accessibility | axe reports 0 critical or serious violations on one page of each kind | E | met |
| A3 | Targets and motion | Interactive targets are at least 44px; no animation under `prefers-reduced-motion` | E (targets), M (motion) | met at 375, 768 and 1440px |
| R1 | Layout | At 375, 768 and 1440px there is no horizontal scroll | T | met in Chrome |
| R2 | Columns | Library shows 1 column below 640px, 2 from 640 to 1023px, 3 from 1024px | E | met |
| B1 | Reproducible build | From a clean checkout, `pnpm install --frozen-lockfile && pnpm run verify` exits 0 on Node 22.23.4 or later | CI | met: CI run 51458521900 |

## Deviations from `features.md` (1-6 accepted by the owner 2026-12-23; 7-10 found by validation, not yet accepted)

1. Compare uses cards at all widths, not a desktop table with sticky labels.
2. The compare parameter is `strains`, not `ids`.
3. No persistent desktop filter rail.
4. One disclaimer string replaces the per-page variants.
5. Strain data is JSON arrays, not one Markdown file per strain.
6. No loading or error states: pages are prerendered.
7. A missing source shows `[NEEDS SOURCE]`; it does not fail the build.
8. No content lint step or vocabulary files.
9. No generated `strains.json`.
10. The disclaimer is at the top of each page, not in a footer.

## Open, not requirements until answered

Which lab dataset (D3), and whether to blank the figures until then. Which jurisdictions' advertising and health-claim rules apply. Whether an age notice is needed.
