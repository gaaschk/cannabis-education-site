# Compare View Component Spec

## Purpose
Presentational renderer for up to three strains side by side. Reads strain IDs from the `?strains=` query param only; the library view owns data loading, dedup and truncation. No fetch, no state management, no routing here.

## Data contract
- URL: /compare?strains=id1,id2,id3
- Duplicate IDs deduped; missing/unknown IDs ignored
- More than 3 IDs: first 3 loaded; toast warning: 'Only 3 strains can be compared; others ignored'
- Strain schema: id, slug, name, featured_image, type, thc_range, cbd_range, terpenes, effects, flavors, aroma, excerpt

## Structure
- <section class='compare-view' role='region' aria-label='Compare {count} strains'>
  - header: <h2>Compare {count} strains</h2> + close control linking to /strains (aria-label='Close compare view')
  - content area: layout chosen by strain count and viewport

## Layouts
1. 0 IDs: centered empty state 'Select strains to compare' with link to /strains
2. 1 ID: single card full width at all breakpoints + CTA 'Add 2 more strains for comparison'
3. 2 IDs: mobile stacked cards; tablet two-up grid; desktop table with sticky label column and effect/THC/CBD rows
4. 3 IDs: mobile stacked cards; tablet three-up grid; desktop three-column table with sticky label column, effect/THC/CBD rows, [NEEDS SOURCE] tags in each cell footer
5. >3 IDs: first 3 loaded with toast warning; layouts 3-4 apply

## Tablet-to-desktop switch
- Below 1024px: stacked cards (1-2 IDs) or multi-up grid (2-3 IDs)
- >= 1024px: table; sticky label column position sticky, left: 0, background $bg-card, z-index 10
- Sticky column cells and row headers: <th scope='row'>; data cells <td>; column headers <th scope='col'>

## Edge cases
- Missing attribute: cell shows '—' in $text-muted; row still renders
- All strains same type: sticky header cell shows 'All indica' / 'All sativa' / 'All hybrid'; mixed types show 'Mixed'
- [NEEDS SOURCE] tags: always in cell footers; 1-3 words; ellipsized if longer; never hidden
- No common effects: each cell lists its own effects; shared effects highlighted in $bg-primary with $text-white
- 1 ID: CTA visible; prev/next navigation hidden
- >3 IDs: toast rendered once; truncation silent (no error)

## Accessibility
- role='region' with aria-label 'Compare N strains'
- Keyboard: Left/Right between cells in table mode; Up/Down between rows
- :focus-visible ring on close X, CTA buttons and cells
- Touch targets min 48px height x 44px width at every breakpoint
- prefers-reduced-motion: static layout; no animated transitions between breakpoint changes

## Design tokens
$breakpoints (mobile <640px, tablet 640-1023px, desktop >=1024px); max-width 360/480/720px; $text-primary, $text-muted, $bg-card, $border-input; spacing scale 4/8/16/24px; $font-family; clamp(14px, 2vw, 20px) floor 14px

## Boundaries
Write only components/compare-view.md. Do not edit layouts/, assets/ or core/ design tokens; responsive CSS (table/grid switch, sticky column) lives in layouts/responsive.css. No fetch, state management or routing here.