# Tests Library Browse Search Filters

Acceptance Criteria Checks:
- L1 Facets render from strains json - facet options match dataset values
- L2 Search matches name aka effects flavors terpenes summary - returns relevant entries
- L3 Zero-match filters display No strains match your filters
- L4 Reset control clears all facets shows full list
- L5 THC CBD displayed as min-max ranges never single figures

Strain Detail Checks:
- D1 NEEDS SOURCE marker present for fields without citable source
- D2 Phenotype variation note present on every strain page

Compare View Checks:
- C1 Max 3 strains displayed 4th clamped with warning
- C2 Fewer than 3 strains shows prompt to add more
- C3 Internal links resolve to valid strain detail pages

Education Page Checks:
- E1 Disclaimer This content is educational only and is not medical advice on every page
- E2 Color contrast 4.5 1 for text 3 1 UI components
- E3 No medical efficacy dosing or jurisdiction claims

Negative Cases:
- N1 Contradictory filters No strains match your filters
- N2 Strain entry missing optional fields NEEDS SOURCE markers rendered
- N3 Compare with 4 strains clamped to first 3 warning displayed
- N4 Broken internal link 404 error state shown
- N5 Unsupported browser small viewport layout breaks touch targets < 44px

Regression Gate:
- Build npm run build succeeds
- Disclaimer Every HTML page contains exact disclaimer text
- Accessibility No WCAG 2.1 AA critical violations
- Responsive Layout functional at 320px 768px 1024px 1440px breakpoints