# Strain Detail Page Code Review

## Observed Defects

### 1. AC6 Violation - Missing [NEEDS SOURCE] Placeholder
**File:** features/f3/strain-detail/page.tsx
**Expression:** `strain.terpenes?.join(', ') || 'Not specified'` and `strain.flavours?.join(', ') || 'Not specified'`
**Consequence:** Users see 'Not specified' instead of being notified that terpene/flavour data is missing and under review. Per edge-cases.md §1-2, empty/missing terpenes/flavours should render '[NEEDS SOURCE]' placeholder alongside the label, not a fabricated value and not a blank gap. Perceiving 'Not specified' as available data could mislead users into thinking the profile is complete.
**Remedy:** Change to: `strain.terpenes ? strain.terpenes.join(', ') : '[NEEDS SOURCE]'` (same for flavours). Always render the section heading so layout stays stable.

### 2. NC2 - Malformed Entry Handling
**File:** features/f3/strain-detail/page.tsx
**Expression:** Direct rendering of `strain.name`, `strain.type`, `strain.summary` without null/undefined checks
**Consequence:** If a dataset entry lacks 'name' or 'summary', the component renders undefined values (e.g., 'Type: undefined', 'Summary: undefined'). This creates a broken UI experience where half-finished profiles display as normal, violating the principle of never inventing summary content.
**Remedy:** Add early check for critical fields. If `!strain.name || !strain.summary`, render 'Incomplete strain profile - under review' state keeping the slug/back link and disclaimer, never showing half-rendered normal profile.

### 3. Missing useEffect Cleanup
**File:** features/f3/strain-detail/page.tsx
**Expression:** `useEffect(() => { async function load() { ... } }, [params.slug])` without return cleanup
**Consequence:** No abort controller for in-flight fetch if component unmounts before request completes. Could lead to processing responses after removal, potential memory leaks, or state inconsistencies.
**Remedy:** Add abort controller: `const controller = new AbortController(); return () => controller.abort();` and pass `signal: controller.signal` to fetch.

## Acceptance Criteria Status
- AC1-AC5, AC7: Pass (correct loading, error, not-found states, disclaimer present)
- AC6: Fail (wrong placeholder for empty terpenes/flavours)
- AC8-AC10: Out of scope for this detail page alone
- NC1-NC5: Partially addressed; NC2 fails

## Recommendations
1. Update terpene/flavour rendering to show '[NEEDS SOURCE]' placeholder per spec
2. Add critical-field null checks with 'Incomplete strain profile' state
3. Add abort controller to fetch useEffect
4. Verify build passes: `npm run build` for features/f3/

--- 
*Review end: CHANGES REQUIRED*