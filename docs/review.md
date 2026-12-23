# Review of the change

2026-12-23, task t10. Scope: `src/`, `scripts/`, `test/`, docs, built pages. Self-review by the author; it is not the independent check the mission asks for.

| # | Finding | Status |
|---|---|---|
| 1 | Education pages published internal editorial notes (`sourceNote`, two bullets) | fixed; `verify.js` now fails on this wording |
| 2 | Library cards had lost the effects and flavours that `f2` showed | fixed |
| 3 | `architecture.md`, `pseudocode.md` had the old `parseCompare` signature | fixed |
| 4 | `content-schema.md` described the old loader as current | fixed: marked superseded |
| 5 | Browser tests are not part of `verify` | fixed: `sop.md` requires both |
| 6 | `package.json` has Astro 7, which needs Node 22.23.4+; default Node, `engines`, ADR-1, `README.md`, `sop.md` still assume Astro 6 | resolved: owner chose Astro 7 (ADR-6) |
| 7 | THC/CBD figures have no approved source (spec D3) | accepted by owner: figures kept; blocks publishing |
| 8 | Some article claims have neither citation nor `[NEEDS SOURCE]` (spec E2) | fixed: markers added, more after validation found gaps; "measured content" wording corrected |
| 9 | Six deviations from `features.md` (listed in `spec.md`) | accepted by owner |
