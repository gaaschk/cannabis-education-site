# Acceptance Criteria Checks for Strain Detail Page

## AC1: Page loads strain data from strains.json
- Check: Fetch /data/strains.json and verify it returns valid array.
- Action: Simulate GET request to /data/strains.json; parse response.
- Expected: 200 OK, array of strain objects.

## AC2: Detail page displays strain name, type, effects, terpenes, flavours, summary
- Check: Render page with a known strain slug; verify all fields populated.
- Action: Load page with slug matching a strain in dataset.
- Expected: All fields rendered, disclaimer present.

## AC3: Loading state shown while fetching data
- Check: Page shows 'Loading strain details...' during fetch.
- Action: Intercept fetch, delay response.
- Expected: Loading spinner/text displayed.

## AC4: Error state shown on network failure
- Check: Page shows error message on network error.
- Action: Force fetch failure.
- Expected: Error paragraph with class 'error'.

## AC5: Not-found state when slug not in dataset
- Check: Page shows 'Strain not found.' when slug mismatches.
- Action: Load page with nonexistent slug.
- Expected: Not-found message, disclaimer rendered.

## AC6: Incomplete strain profile handling
- Check: Missing terpenes/flavours show [NEEDS SOURCE] placeholder.
- Action: Dataset entry with empty terpenes/flavours.
- Expected: Placeholder text, disclaimer present.

## AC7: Disclaimer present on every state
- Check: Disclaimer text 'This content is educational and not medical advice.' appears in all rendering states (loading, error, not-found, success, incomplete, partial compare).
- Action: Render component in each state; check for disclaimer text.
- Expected: Disclaimer text present in DOM.

## AC8: Compare view with 1, 2, 3 strains
- Check: Compare grid renders selected strains; empty slots show dashed placeholders.
- Action: Select 1, 2, 3 strains in compare UI.
- Expected: Grid respects cap of 3; 4th selection prevented with notice.

## AC9: Responsive layout at breakpoints
- Check: Layout adapts at mobile, tablet, desktop breakpoints.
- Action: Resize viewport; inspect CSS grid/flex.
- Expected: No horizontal scroll, readable text, touch targets >= 48px.

## AC10: Accessibility - no critical violations
- Check: Automated aXe scan passes with no WCAG AAA violations, any WCAG AA is acceptable.
- Action: Run axe-core on the detail page.
- Expected: Zero critical violations.

## Negative Cases

### NC1: Empty strains.json
- Action: Serve empty array at /data/strains.json.
- Expected: Fallback empty state, disclaimer present, no crash.

### NC2: Malformed strain entry (missing required fields)
- Action: Dataset entry missing 'name' or 'summary'.
- Expected: Incomplete state shown, disclaimer, no half-rendered profile.

### NC3: Broken internal link to detail page
- Action: HREF pointing to nonexistent slug.
- Expected: 404/not-found state, not silent fallback.

### NC4: Unsupported browser features
- Action: Simulate missing CSS flex or viewport meta.
- Expected: Layout gracefully degrades, disclaimer still visible.

### NC5: Search/filter no matches
- Action: Apply filters that match zero strains.
- Expected: Empty state with query message, reset control.

## Regression Gate (release criteria)

- Build succeeds: `npm run build` completes without errors for the features/f3/ folder.
- Disclaimer coverage: Every generated HTML page under /strain/* contains the exact string 'This content is educational and not medical advice.'.
- Accessibility: `npx axe-statement` (or equivalent) reports zero critical violations on the detail page.
- Responsive breakpoints: Layout passes CSS viewport tests at 320px, 768px, 1440px without horizontal overflow or missing content.
- Compare cap enforcement: Programmatic attempt to add a 4th strain triggers notice 'You can compare up to three strains' and does not add invisible/phantom strain.

## Edge Case Checks (summary)
- Missing terpenes: placeholder [NEEDS SOURCE] rendered.
- Missing flavours: placeholder [NEEDS SOURCE] rendered.
- Missing name/summary: 'Incomplete strain profile - under review' state.
- No search matches: empty state with active query message.
- Compare <3 strains: grid fills selected, slots show empty placeholders.
- Compare >=4 strains: inline notice caps at 3, existing intact.
- Slug not found: not-found state with back link.
- Disclaimer invariant: present in all states.