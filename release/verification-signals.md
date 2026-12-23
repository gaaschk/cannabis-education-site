# Post-publish verification signals

Separates **"the build succeeded"** (a CI fact) from **"the deployment is healthy"** (a served-traffic fact). Nothing here has been measured. Interpreting live telemetry belongs to SRE; these are proposed checks for SRE to confirm.

## Build success (CI, before publish)

- Entry-point build exits 0; artifact hash recorded.
- Emitted file count matches the route manifest; no route silently absent.
- Canonical disclaimer string asserted verbatim in 100% of emitted HTML, including 404, empty and error states.
- Link checker: 0 broken internal links.
- axe: 0 critical/serious violations.
- Prohibited-phrasing scan (medical, dosing, legality, superlatives): 0 hits.
- Every numeric range has a citation, or shows `[NEEDS SOURCE]`.

Build success proves packaging only. It does not prove a page is reachable, cached correctly, or safe to read.

## Deployment healthy (served, per stage)

| Signal | Healthy | Unhealthy |
|---|---|---|
| Status on manifest routes | 200 for every route | any unexpected 4xx/5xx |
| HTML page count served | equals manifest | lower = partial deploy |
| Canonical disclaimer in fetched HTML | present on every route fetched | any miss → rollback |
| Assets (`styles.css`, inline scripts) | 200, correct content-type | non-200 or HTML error body |
| `/compare/?strains=a,b,c` | selected strains render | empty state for every link |
| 404 handling | in-site 404 with disclaimer | host default, no banner |
| Filter/search | narrows results; empty state on zero hits | full list returned regardless |
| Performance | TTFB and cache-hit rate at host baseline | regression vs prior deploy |
| Client console | no errors | errors on load |

## Do not conflate

- Green CI with a broken page = **unhealthy deployment**; rollback applies.
- A healthy-looking page with a medical or dosing claim = **unsafe deployment**; rollback and content freeze.
- No telemetry yet = **unknown**, not healthy.

## Missing

No host, analytics, prior baseline, or deployment has been observed. Every signal above is planned, not evidenced.
