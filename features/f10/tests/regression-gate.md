# Regression gate (measurable)

The gate is the set of criteria below, all recomputed on every build. A release
is blocked by any red line. Nothing here is evidenced yet: no build output,
`dist/`, browser run or dataset was supplied, so **every criterion is
unverified**.

| ID | Criterion | Measurable bar | Method | Status |
|---|---|---|---|---|
| G1 build | Build succeeds | `pnpm run build` exit 0; `dist/` non-empty; `public/data/strains.json` parses, `version === 1`, `items.length ≥ 1` | CI exit code + JSON schema | planned, unverified |
| G2 disclaimer | Every generated page carries the footer | 100% of `*.html` in `dist/` contain `DISCLAIMER_V1.footer` verbatim, including `404.html` and any no-match page; 0 misses; `checked === total` printed | `check:disclaimer` | planned, unverified |
| G2b inline variants | Strain pages carry `strain_inline`, education pages `education_inline` | 100% coverage, 0 misses | same script, per-route | planned, unverified |
| G3 accessibility | No accessibility-critical violations | axe on `/`, `/strains`, one detail page, `/compare?ids=a,b,c`, all five education pages: 0 critical issues; keyboard-only pass on filter, search, add-to-compare | automated + manual artifact | planned, unverified |
| G4 responsive | Layout holds at each breakpoint | at 320, 639, 640, 768, 1023, 1024, 1440: `scrollWidth ≤ innerWidth`; no clipped filter rail; targets ≥44px; body ≥16px | automated browser run, or checked-in screenshots per width | planned, unverified |
| G5 content count | Library is 40–60 entries | published (`status: reviewed`) count within 40–60 | `content:lint` | unknown — `verify.md` says "min 5", unresolved (F2) |
| G6 doc truth | Docs match the repo | every command and path named in docs resolves; every `(open question N)` resolves | D6/D7/D4 | planned, unverified |

**Blocking risk:** G4 is currently manual, so it cannot block anything; either
script the width checks or make a screenshot set a required release artifact.

**Release criteria still unverified:** G1–G6, all of them. Cheapest sequence to
close: G1 → G2/G2b → G5 → G3 → G4.
