# Review — Documentation feature (f10)

Scope: docs-only. Read `features/f10/docs/*`, `scripts/verify.md`, `scripts/verify.md`'s edge cases, and the existing `docs/` they build on. Nothing was run; no repo source, `package.json`, `dist/`, or dataset was supplied. **Observed** = read in supplied files. **Assumed** = inference. **Recommended** = proposal.

## Verdict: CHANGES REQUIRED

### D1 — High — Entry-count floor contradicts the brief

- File: `scripts/verify.md`, build list step 2: `Strain Markdown entries (min 5, target 40-60)`; `docs/README.md` says `~40–60 entries`.
- Expected: the runbook's gate matches the brief and `docs/interfaces.md` (40–60 published entries).
- Actual: a 5-entry library passes the stated gate, so the core requirement is not enforced by the feature's own runbook.
- Remedy: set the floor to 40 in `content:lint`, with an explicit local override flag; state it in `verify.md`.

### D2 — High — Client failure modes are undefined and outside the disclaimer gate

- Files: `docs/assumptions.md` (`the only file the client fetches is public/data/strains.json`), `scripts/verify.md` edge cases.
- Expected: documented behaviour when `strains.json` 404s, is malformed, or JavaScript is off; the footer disclaimer remains visible in those states.
- Actual: only empty search/filter results are covered. A failed fetch or disabled JS leaves the library and `/compare/` blank, and `check:disclaimer` scans static `dist/` HTML only, so client-rendered empty/error states are unchecked.
- Remedy: specify a visible error state plus a no-JS baseline (static list or `<noscript>`), require the footer string in those states, and add both to the verification list.

### D3 — Medium — Edge-case claim contradicts the schema

- File: `scripts/verify.md`: `Missing terpene/flavour fields show [NEEDS SOURCE]`.
- Expected: one rule. `docs/content-schemas.md` makes `terpenes` and `flavors` required (missing field fails the build) and reserves `[NEEDS SOURCE]` for `thc: null` / `cbd: null`.
- Actual: two incompatible behaviours documented for the same input; an implementer will pick one arbitrarily.
- Remedy: reword to "missing terpene/flavour fields fail `content:lint`; `null` THC/CBD render `[NEEDS SOURCE]`".

### D4 — Medium — Responsive compliance cannot block a release

- File: `scripts/verify.md`: `check:responsive # manual verification at 320, 768, 1024, 1440`.
- Expected: the brief's responsive requirement has a check that fails on regression.
- Actual: a manual step that can be skipped; boundary widths (639/640/1023/1024) are not sampled, so band errors pass unnoticed.
- Remedy: state whether width assertions are scripted or a checked-in screenshot set is a required release artifact; add boundary widths.

### D5 — Low — Build-order lists disagree

- Files: `docs/architecture.md` (7 steps, layout first) vs `scripts/verify.md` (10 steps, content first).
- Expected: one canonical ordered list.
- Actual: a reader cannot tell which order gates a build.
- Remedy: keep the list in one file and have the other link to it.

## Checked and not a defect

- The `(open question 1)` reference resolves to `docs/open-questions.md` item 1 and the numbered rules list.
- Hedge/terminology posture matches the evidence base: labels are shorthand ([springer.com](https://link.springer.com/article/10.1186/s42238-026-00528-3)); no dosing or efficacy claims appear.
- Scope respected: no layout, templates, schemas, or code are changed by this feature.

## Missing evidence

- No dataset is chosen, so no entry can be `reviewed`; the docs correctly leave this open.
- Whether the named commands and paths (`content:lint`, `build-index.ts`, `_redirects`, `check:links`) exist cannot be confirmed from the supplied files; docs present them as runnable. Re-verify once the repo is visible.
