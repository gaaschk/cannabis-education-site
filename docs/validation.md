# Independent validation

2026-12-23, task t14. A separate agent without the author's conversation checked the 24 requirements in `spec.md` in a copy of the project (Node 22.24.0, headless Chrome). It changed nothing. It is an AI check, not a human or legal review.

## First check

**20 pass, 3 fail, 1 not verified.** The final state is in the re-check section below.

| Requirement | Verdict | Why |
|---|---|---|
| D3 figures have a source | fail | Only breeder and seed-bank listings |
| E2 unsupported claims marked | fail | Unmarked claims in `misconceptions.md` and `terpenes.md` |
| A3 targets 44px | fail | At 375px: `summary` 25px, breadcrumb 17px, card title links 22px, education links 25px |
| A2 axe | not verified | axe not available |
| D1, D2, D4, L1-L3, S1, C1-C3, E1, P1-P5, A1, R1, R2, B1 | pass | |

Other findings at that time:

1. The "20% or higher" THC filter matches nothing: it tests the range minimum, and the highest minimum is 19%. "15% to under 20%" matches 40 of 45. (Confirmed by the author.)
2. A misspelled key such as `thc_rnage` builds and shows `[NEEDS SOURCE]`. Whitespace-only names and summaries pass.
3. Three strains have no source, and their library cards do not say so. (Confirmed.)
4. `harlequin` says it makes no claim about effects, then lists them. (Confirmed.)
5. Unit tests still pass with most search fields, the type filter or the THC boundary broken.
6. `verify.js` misses relative broken links and several dosing and medical wordings. None is in the site today.
7. `spec.md` does not list these differences from `features.md`: missing sources do not fail the build; no content lint or vocabulary check; no generated `strains.json`; the disclaimer is at the top, not the footer.
8. Stale statements in `security-review.md` (no remote), `styles.css` and `pseudocode.md` (44px targets), `review.md` finding 8, `research.md` (Astro 6), `architecture.md` (where the indica/sativa caveat appears).

Not checked: screen readers, browsers other than Chrome, Node 22.23.4 exactly, dependency advisories, accuracy of the strain figures.

## Re-check after fixes (2026-12-23)

A second independent agent re-checked the fixes. D1, E2, A2, L2, P4 and P5 passed; all 24 requirements have now been checked by someone other than the author. It failed A3 (the "browse strains" link on empty compare) and old findings 7 and 8, and found that the browser tests passed on a missing page and that several tests were weak. Those were fixed, and a final narrow re-check by the same agent passed A3 at 375, 768 and 1440px on all pages, confirmed the new tests fail when what they cover is broken, and reported only minor document errors, since corrected.

Result: D3 is the one requirement not met. Findings above are fixed except as listed here.

Still open:

- The THC filter is now usable but broad: "15% to under 20%" and "20% or higher" each return 41 of 45, because most ranges span 20%.
- The banned-wording list is a heuristic. "Take one puff", "0.5 g" or "helps you sleep" would pass it. The link check reads double-quoted `href`/`src` only, which is what Astro emits.
- Nothing builds with bad data end to end, so removing the duplicate-slug call from `content.config.ts` would not fail a test.
- Deviations 7-10 in `spec.md` await the owner's acceptance.
- "The two are different things" (`terpenes.md`) and "Avoid mixing cannabis with alcohol" carry no marker; read as definition and advice.
- One moderate axe `region` notice on every page.
