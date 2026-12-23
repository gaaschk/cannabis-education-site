Feature Tests: Compare View

## Acceptance-Criterion Check Matrix

| ID | Criterion | Setup | Action | Expected Result | Status |
|----|-----------|-------|--------|-----------------|--------|
| AC1 | Compare view renders 3 valid strains | GET /compare/?ids=id1,id2,id3 | Load page | 3 cards (mobile) or table rows (desktop) populated with strain data | planned |
| AC2 | Empty state when no IDs | GET /compare/ | Load page | EmptyState with Add strains to compare link and Browse strains link | planned |
| AC3 | >3 IDs deduped to 3 | GET /compare/?ids=id1,id2,id3,id4 | Load page | First 3 in URL order displayed, excess ignored | planned |
| AC4 | Duplicate IDs deduped | GET /compare/?ids=id1,id1,id2 | Load page | One column per unique strain | planned |
| AC5 | Unknown IDs ignored | GET /compare/?ids=nonexistent | Load page | EmptyState rendered | planned |
| AC6 | Missing terpene field | Strain entry lacks terpenes key | Cell shows [NEEDS SOURCE] | planned |
| AC7 | Missing CBD range | Strain entry lacks cbd_range key | Cell shows [NEEDS SOURCE] | planned |
| AC8 | Disclaimer present on every page | Any page source | String search for disclaimer text | Text This content is educational and is not medical advice. found | planned |

## Negative and Edge-Case Tests

| TID | Scenario | Setup | Action | Expected Result | Status |
|-----|----------|-------|--------|-----------------|--------|
| NE1 | Four or more IDs | GET /compare/?ids=a,b,c,d,e | Load page | Dedup to first 3, keep URL order | planned |
| NE2 | All unknown IDs | GET /compare/?ids=inv1,inv2 | Load page | EmptyState rendered | planned |
| NE3 | One valid ID only | GET /compare/?ids=valid | Load page | Selection-style EmptyState (one-card optional, prompt to add) | planned |
| NE4 | Broken internal link | href=/strain/nonexistent | Click link | 404 or graceful fallback, no JS error | planned |
| NE5 | Unsupported browser class | User-agent Chrome 70 | Load page | Layout degrades gracefully, no crash | planned |

## Regression Gate (Measurable Release Criteria)

- Build: CI npm run build exits 0 (planned)
- Disclaimer presence: Automated scan asserts every HTML file under dist/ contains the exact disclaimer string (planned)
- Accessibility critical violations: axe-core CI plugin reports 0 WCAG AA violations (planned; unknown until run)
- Responsive layout: Viewport resizing at 320px, 768px, 1024px, 1440px preserves column/card structure without overflow (planned)
- Disclaimer contrast: Lighthouse CI reports >= 4.5:1 contrast for disclaimer text (planned)

## Release Criteria Remaining Unverified

- Full cross-browser compare flow
- Automated accessibility scan on CI with real strain data
- End-to-end e2e test with synthetic strain payload