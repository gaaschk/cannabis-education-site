Enumerated Edge Cases
---------------------
1. Missing terpene/flavour notes
   - Render "Terpene notes: none listed" with sufficient contrast.
   - Image alt defaults to strain name + "illustration".
   - Screen reader announces as note, not error.

2. No search/filter matches
   - Display: "No strains match your selection. Try adjusting filters."
   - Focusable retry or clear button.
   - Announced as status message.

3. Compare with fewer than three strains
   - Show only active slots; table caption reads "Compare 2 strains selected" (or 1).
   - Screen reader summary caption updated dynamically.
   - Empty slots have inert, focusable placeholder with text "Add a strain".

4. Attempt to compare more than three strains
   - Silently cap selection at three.
   - Toast notification: "Only three strains can be compared at once. Remove excess selections to proceed."
   - Focus returns to the first three selected chips; excess removed silently.

Write Boundaries
- Create: spec/feature-spec.md, spec/accessibility-requirements.md, spec/edge-cases.md
- Modify: components/Disclaimer.vue, components/FilterChips.vue, components/CompareView.vue (add accessibility patterns)
- Do NOT modify: content/*.md, layouts/BaseLayout.vue, package.json, existing styling outside components.