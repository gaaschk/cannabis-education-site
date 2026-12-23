# Feature Spec: Responsive Layout for Cannabis Education Site

## Routes & URLs
- GET /strains — strain library list with filter UI, supports ?type=sativa|indica|hybrid, ?effect=xxx, ?flavor=xxx, ?min_thc=xx, ?max_thc=xx, ?search=q
- GET /strains/{slug} — strain detail page
- GET /education — education section (basics, terpenes, misconceptions, legality, harm reduction)
- GET /compare?strains=id1,id2,id3 — compare view (up to 3 strains; extra IDs truncated with warning)

## Content fields consumed
Strain schema: id, name, slug, url, excerpt, featured_image, categories, category_slugs, type (indica/sativa/hybrid), thc_range, cbd_range, thc_min/thc_max, cbd_min/cbd_max, terpenes, effects, flavors, aroma, description.
Education schema: section headings, body copy, disclaimer text, [NEEDS SOURCE] tags.

## File write boundaries
- Will create: spec/feature-spec.md, components/strain-card.md, components/filter-bar.md, components/compare-view.md
- Must not modify: layouts/, assets/, core/ design tokens, server routing logic

## Enumerated edge cases
1. Missing terpene/flavour notes — card footer shows 'Terpene profile not available' in $text-muted grey; [NEEDS SOURCE] tag remains visible beside effect tags.
2. No search/filter matches — centered empty state with 'No strains found' text and 'Reset filters' button; grid integrity preserved (no broken rows).
3. Compare view with 1 ID — single card with CTA 'Add 2 more strains for comparison'.
4. Compare view with 2 IDs — mobile: stacked cards; desktop: table with sticky label column and effect/THC/CBD rows.
5. Compare view with 3 IDs — mobile: stacked cards; desktop: three-column table with sticky label column; [NEEDS SOURCE] tags in footer row.
6. Attempt to compare >3 strains — first 3 loaded, toast warning 'Only 3 strains can be compared; others ignored'.

## Accessibility & disclaimer requirements
- Persistent footer band on every page: 'This is educational content, not medical advice.' Never truncated; line-clamp single-line visibility at mobile.
- Text scales via clamp(14px, 2vw, 20px); WCAG AA contrast 4.5:1 at all breakpoints.
- [NEEDS SOURCE] tags always visible in card footer beside effect tags; never hidden by collapsed sidebars or transitions.
- Interactive elements min 48px height x 44px width; visible focus ring at every breakpoint via :focus-visible.
- prefers-reduced-motion disables non-essential layout animations; transforms for state changes; no layout jitter on resize.

## Design tokens consumed
- Breakpoints: mobile <640px, tablet 640–1023px, desktop >=1024px
- Max card width: 360px (mobile), 480px (tablet), 720px (desktop)
- Spacing scale: 4px / 8px / 16px / 24px
- Color tokens: $text-primary, $text-muted, $bg-card, $border-input
- Font stack: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif
- Type scaling: clamp(1rem, 2vw, 1.25rem), floor 14px

## SEO / technical notes
Breakpoints declared in CSS via @media queries; no server-side breakpoint detection for MVP. Filter state lives in URL query params (not local storage) so breakpoint resize re-evaluates from URL without jitter.

## Risks & open questions
- [NEEDS SOURCE] tag length variation could wrap unpredictably — limit to 1-3 words; test at 375px, 768px, 1440px.
- Image aspect-ratio variance — object-fit: cover, max-height 120px, placeholder square avatar.
- Open questions: compare table switch point (viewport 1024px vs container-based); education pages share breakpoints vs different sequence; placeholder imagery aspect-ratio constraints; server-SSR breakpoints vs client media queries.

Next steps: implement strain-card, filter-bar, compare-view per spec; wire query-param filters; add persistent footer disclaimer; test at 375px / 768px / 1440px.
