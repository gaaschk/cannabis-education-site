# Feature Tests: Site Shell with Disclaimer

## Acceptance Criteria

- AC-01: BaseLayout renders on routes /, /library, /education, /disclaimer. Expected: nav + disclaimer banner present.
- AC-02: Disclaimer banner visible on every page viewport. Expected: non-collapsible banner, always visible.
- AC-03: Disclaimer text + /disclaimer link present. Expected: educational text stating not medical advice with link to /disclaimer.
- AC-04: Navigation links functional (Brand, Library, Education, Disclaimer). Expected: route changes on click.
- AC-05: 404 fallback renders shell. Expected: nav + banner + footer on unknown routes.
- AC-06: Fallback banner when disclaimer entry missing. Expected: built-in short banner (not blank).

## Negative and Failure Cases

- NC-01: Empty/missing disclaimer entry. Expected: built-in fallback banner rendered.
- NC-02: Nav target missing/404. Expected: shell still renders (nav + banner + footer).
- NC-03: Compare with 1 strain selected. Expected: compare action disabled, hint shown.
- NC-04: Compare with 2-3 strains selected. Expected: compare action enabled for 2-3, blocked for >3.
- NC-05: No search/filter matches. Expected: shell chrome unchanged; empty state in library feature.
- NC-06: Missing optional strain fields. Expected: null values tolerated; no invention.
- NC-07: Broken internal link. Expected: error handled; shell still renders.
- NC-08: Unsupported browser. Expected: graceful degradation; disclaimer still visible.

## Regression Gate (Measurable)

- Build succeeds: npm run build completes without errors.
- Every generated page contains disclaimer text: automated scan verifies HTML present.
- No accessibility-critical violations: a11y scan passes WCAG 2.1 AA (contrast >= 4.5:1, skip link, keyboard operability).
- Responsive layout at breakpoints: 375px, 768px, 1440px - no horizontal scroll, no broken layout.

## Release Criteria (Unverified)

- Disclaimer contrast >= 4.5:1 WCAG AA (requires design review).
- Skip link functional and visible on focus (requires manual testing).
- Keyboard operability of navigation (requires manual testing).
- Banner always visible without scroll (requires viewport testing).