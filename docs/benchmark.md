# Benchmark against the baseline

2026-12-23, task t8. Baseline: `features/f2` at commit f83e145. Current: the Astro site. Same machine, Node 22.17, build time is the median of 5. Page weight is HTML plus linked CSS and JS.

| Measure | Baseline (f2) | Astro | Result |
|---|---|---|---|
| Build time | 0.05 s | 1.46 s | **worse** |
| HTML pages | 48 | 55 | - |
| `dist/` size | 250,214 B | 197,973 B | better |
| `/strains/` gzip (raw) | 14,654 (121,650) | 9,470 (58,171) | better |
| `/strains/blue-dream/` gzip (raw) | 3,621 (11,512) | 2,969 (9,211) | better |
| `/compare/` gzip (raw) | 3,081 (9,847) | 8,272 (48,439) | **worse** |

**Verdict: the gate "no worse than the baseline" is not met.**

- Build time is the cost of using Astro (ADR-1).
- `/compare/` is larger because all 45 strains are prerendered into it. The baseline page is smaller but shows no strains for any selection, so it is not a like-for-like comparison.

Not measured: load or interaction timing in a browser.

## Acceptance

2026-12-23: asked whether to accept the two worse results, the owner later replied "it's fine continue with the benchmark", read as acceptance. The gate is passed by that acceptance, not by the numbers. The Astro column is the baseline for future comparisons.

## Re-run on Astro 7

2026-12-23, Node 22.24.0, after ADR-6 and the review fixes. These replace the Astro column above as the baseline: build 0.85 s; `dist/` 199,933 B; gzip `/strains/` 10,009, strain page 2,979, `/compare/` 8,262. The same two measures remain worse than f2 (accepted above).
