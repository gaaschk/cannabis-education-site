Regression Gate: Compare View

## Measurable Release Criteria

| Criterion | Check | Target | Status |
|-----------|-------|--------|--------|
| Build succeeds | npm run build in CI | Exit code 0 | planned |
| Disclaimer presence | String scan dist/**/*.html | 100% coverage | planned |
| Accessibility critical violations | axe-core CI scan WCAG AA | 0 violations | planned |
| Responsive layout | Viewport resizing 320, 768, 1024, 1440 px | Layout intact, no overflow | planned |
| Disclaimer contrast | Lighthouse CI contrast audit | >= 4.5:1 | planned |

## Unverified Criteria

- Full cross-browser compare flow
- Automated accessibility scan on CI with real strain data
- End-to-end e2e compare flow with synthetic payload