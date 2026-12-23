Critical Defects---------------

1. ComparePage only renders ComparisonTable (not CompareCards). Spec requires stacked CompareCards on mobile/tablet. On mobile, comparison-table display:none, so comparison shows nothing. File: features/f4/pages/ComparePage.tsx.

2. ComparisonTable row mapping broken. Ternary logic for rowIdx 0 always falls to terpenes. File: features/f4/components/ComparisonTable.tsx.

3. EmptyState.tsx has invalid JSX preventing render. File: features/f4/components/EmptyState.tsx.