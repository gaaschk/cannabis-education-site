# Feature Review: Accessibility & Interaction (f8)

## Summary
Review of WCAG 2.1 AA compliance implementation for cannabis education site. Identified critical accessibility defects that prevent required user behavior, plus failure-mode findings and recommended fixes.

## Critical Defects

### 1. FilterChips.vue: tabindex="-1" isolates chips from keyboard tab order
**Expression**: `:tabindex="-1"` on chip buttons
**Consequence**: Users navigating via Tab skip over all filter chips entirely. Only Arrow-key navigation within the group is possible, which is insufficient for users who rely on Tab focus order. This stops the required behavior of keyboard-navigable filter controls.
**Recommendation**: Remove `tabindex="-1"` or set to `tabindex="0"` to include chips in natural DOM tab order. Arrow-key navigation can be retained as an enhancement for rapid cycling within the group.

### 2. StrainCard.vue: Image source throws TypeError on missing strain_name
**Expression**: `:src="/images/'' + strain.strain_name.toLowerCase().replace(/ /g, '-') + '.jpg'"`
**Consequence**: When a strain entry lacks `strain_name`, the template evaluation crashes with TypeError, breaking page rendering. Missing image entirely and potentially causing downstream errors.
**Recommendation**: Add guard: `:src="strain.strain_name ? '/images/'' + strain.strain_name.toLowerCase().replace(/ /g, '-') + '.jpg' : '/images/placeholder.jpg'"`

## Failure-Mode Findings

### Empty strain data
If strain entries have missing fields (type, thc_range, effects), the StrainCard displays literal "undefined" strings. The conditional `strain.effects ? ... : 'None listed'` works for null/undefined, but missing text properties render unmarked-up undefined values.

### Zero filter options
FilterChips keydown handler performs `(previousFocusIndex + 1) % options.length` — if `options.length` is 0, this throws RangeError. No guard exists.

### Compare caption grammar
CompareView caption reads "Compare {{ cappedStrains.length }} strains selected" — for 1 strain, this reads "Compare 1 strains selected" (subject-verb disagreement). Should use singular form.

## Recommended Fixes (proportionate)

1. FilterChips: `tabindex="0"` + keep Arrow navigation
2. StrainCard: Guard image src and alt with optional chaining + placeholder fallback
3. FilterChips: Guard keydown against `options.length === 0`
4. CompareView: Use dynamic singular/plural caption text
5. Skip link: Verify `#main-content` exists on all rendered pages

All fixes address genuine accessibility or data-crash risks without style preferences.
PASS