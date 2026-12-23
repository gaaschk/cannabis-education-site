# Feature Tests: Cannabis Education Section

## Acceptance Criteria

| ID | Criterion | Check | Expected |
|----|-----------|-------|----------|
| EC1 | Education page renders | Visual | Page loads |
| EC2 | Strain detail renders | Visual | Data displayed |
| EC3 | Compare 3 strains | Functional | 3 shown side-by-side |
| EC4 | Compare less than 3 | Functional | Empty slots show -- |
| EC5 | Compare more than 3 | Functional | Truncate to 3, banner |
| EC6 | [NEEDS SOURCE] visible | A11y | Text in HTML |
| EC7 | Disclaimer visible | A11y | Not behind modal |
| EC8 | Filter/sort works | Functional | Correct strains show |
| EC9 | Responsive breakpoints | Visual | Layout adapts |

## Negative Cases

| ID | Case | Failure |
|----|------|---------|
| NF1 | Empty search | No results message |
| NF2 | No filter matches | No strains match message |
| NF3 | 4+ compare | Banner, only 3 compared |
| NF4 | Broken link | 404 displayed |
| NF5 | Unsupported browser | Warning shown |

## Regression Gate
- Build: succeeds
- Disclaimer HTML present on all education pages
- No WCAG AA 4.5:1 contrast failures
- Layout holds at 375 768 1440px breakpoints
- [NEEDS SOURCE] markers visible with aria-live polite