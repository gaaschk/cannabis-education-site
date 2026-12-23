## Acceptance Criteria Checks
- [AC-1] Layout at 375px (mobile <640px): strain cards stack vertically, one per row; filter UI collapses into <details>; compare view stacks cards full-width with CTA; no horizontal scroll.
- [AC-2] Layout at 768px (tablet 640-1023px): two-column grid of strain cards; filter rail condenses into top bar; compare view shows two cards side-by-side or stacked per orientation; sticky label column absent.
- [AC-3] Layout at 1440px (desktop >=1024px): three-column grid; persistent filter sidebar; compare view presents table with sticky label column and effect/THC/CBD rows; [NEEDS SOURCE] tags readable.
- [AC-4] No horizontal scroll: grid container max-width 100%; overflow-x: hidden; card content wraps vertically; long strings ellipsized.
- [AC-5] Disclaimer visibility: persistent footer band on every page contains "This is educational content, not medical advice." Text scales via clamp(), never below 14px; WCAG AA contrast 4.5:1 maintained at all breakpoints; disclaimer never truncated; line-clamp ensures single-line visibility at mobile.
- [AC-6] [NEEDS SOURCE] tags always visible in card footer beside effect tags, never hidden by collapsed sidebars; tags limited to 1-3 words; tested at 375px, 768px, 1440px.
- [AC-7] Touch targets: interactive elements min 48px height, 44px width; focus ring visible via :focus-visible at every breakpoint.
- [AC-8] prefers-reduced-motion: fade-in instead of scale-up on mount; no animated transitions between breakpoint changes; layout shifts avoided.
- [AC-9] Empty state: when filter matches no strains, centered "No strains found" text with "Reset filters" button; grid integrity preserved (no broken rows).
- [AC-10] Compare view 1 ID: single card with CTA "Add 2 more strains for comparison"; full-width at all breakpoints; prev/next navigation hidden.
- [AC-11] Compare view 2 IDs: mobile cards stack vertically; tablet two cards side-by-side; desktop table with two rows and sticky label column; [NEEDS SOURCE] tags in footer row of each cell.
- [AC-12] Compare view 3 IDs: mobile stacked cards; tablet three cards across; desktop table with three rows, sticky label column; [NEEDS SOURCE] tags in each cell footer.
- [AC-13] Compare view >3 IDs: first 3 loaded, toast warning "Only 3 strains can be compared; others ignored"; layouts 3-4 apply.
- [AC-14] Broken internal links: navigating to /strains/{nonexistent} returns 404 or fallback page; no JavaScript errors.
- [AC-15] Unsupported browser: layout degrades gracefully using flex fallback; no critical visual breaks; touch targets remain usable.

## Negative Cases
- EN-1 Empty search/filter results: expected centered "No strains found" with "Reset filters" button; grid integrity preserved.
- EN-2 Malformed strain missing terpene array: card footer shows "Terpene profile not available" in $text-muted, [NEEDS SOURCE] remains visible.
- EN-3 Malformed strain missing effects array: only [NEEDS SOURCE] tag and type badge shown in footer; empty state tag omitted.
- EN-4 Compare view with four strain IDs: first 3 loaded, toast warning displayed; fourth ID ignored; layout applies for 3 IDs.
- EN-5 Broken internal link /strains/fake-slug: 404 page rendered, no console errors.
- EN-6 Unsupported browser (IE 11): layout gracefully degrades; critical visual breaks avoided; touch targets >=48px.

## Regression Gate
- RG-1 Build succeeds: `npm run build` exits 0; no TypeScript errors; all CSS/JS passes linter.
- RG-2 Disclaimer presence: automated script fetches each generated page (/, /strains, /strains/{slug}, /education, /compare?) and asserts the string "This is educational content, not medical advice." appears in the persistent footer band.
- RG-3 Accessibility-critical violations: axe-core CI step reports zero violations with severity "critical" or "serious" across all pages.
- RG-4 Responsive layout at breakpoints: visual regression diff compares rendered HTML at 375px, 768px, 1440px against approved baselines; no unexpected shifts in card column counts, disclaimer truncation, or [NEEDS SOURCE] tag wrapping beyond 3 words.
- RG-5 Touch target and focus compliance: automated test script clicks/focuses each interactive element and verifies computed height/width >=48px/44px and :focus-visible outline present.