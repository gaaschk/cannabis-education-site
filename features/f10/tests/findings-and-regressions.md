# Findings and proposed regression tests

Observed = read in the supplied files. Assumed = inference. Recommended =
proposal. No finding is confirmed by a run.

**F1 — Dangling open-question reference.** Observed: `docs/architecture.md`
cites "(open question 1)"; the only question list is under "Open Questions for
the Owner" in the rules doc and is unnumbered. Assumed: the numbering was
intended. Recommended: number the list in an `features/f10/` addendum (the docs
are frozen by the feature spec), and keep check D4 as the regression test so a
future ref cannot dangle again.

**F2 — Entry-count conflict.** Observed: brief and `docs/interfaces.md` say
40–60; `features/f10/scripts/verify.md` says "min 5". Recommended: decide the
floor (40 reviewed entries is the brief), then assert it in `content:lint` with a
loud override flag for local builds. Regression: fixture repo with 39 entries
fails, 40 passes, 61 fails.

**F3 — Off-vocabulary handling differs.** Observed: `docs/content-schemas.md`
says build fails; the spec's edge case 7 says the entry is excluded. Recommended:
pick one (build fails — quieter) and add N6 as the fixture that locks it.

**F4 — Disclaimer key vs variant naming.** Observed: `DISCLAIMER_V1` keys are
`strain_inline` / `education_inline`; the documented prop values are
`strain-inline` / `education-inline`. Assumed: a mapping exists. Regression: a
unit test that every variant resolves to a key and returns the exact string,
plus one rendered page per variant.

**F5 — Bucket boundaries overlap.** Observed: THC buckets `0–10`, `10–20`,
`20+` are written inclusively at both ends, so a range spanning 10 or 20 has no
defined bucket. Recommended: state half-open buckets and test fixtures
`{10,10}`, `{5,15}`, `{20,25}`.

**F6 — Browser baseline and no-JS behaviour undefined.** Observed: docs say
zero JS by default with one island, but name no supported browsers and no
fallback. Recommended: state the baseline (last two versions, evergreen) and a
`<noscript>` list of strains; then N15 becomes a real test instead of an unknown.

**F7 — Responsive check cannot fail a build.** Observed: `check:responsive` is
manual. Recommended: scripted width assertions (G4) or a required screenshot
artifact; otherwise the criterion is aspirational.

Overall: 7 findings, 1 observed-and-confirmed in text (F1), 6 needing an owner
decision before their regression test can assert a single outcome.
