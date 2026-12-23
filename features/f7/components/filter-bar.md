# Filter Bar Component Spec

## Purpose
Presentational, URL-param-driven filter UI for the strain library (GET /strains). It reads and writes filter state entirely through the query string; it performs no fetch, no local state management and no routing itself. The library view owns the filtering.

## Data contract (query params on /strains)
- type: enum — sativa | indica | hybrid (single value; absent = no type filter)
- effect: string (single value; absent = no effect filter)
- flavor: string (single value; absent = no flavor filter)
- min_thc: number, percent; invalid or reversed bounds (min > max) are ignored and treated as unset
- max_thc: number, percent; same handling
- search: string; substring match; absent = no search

Unknown keys are ignored. Params are the single source of truth, so breakpoint resize and reload re-evaluate without jitter.

## Structure
- <form class='filter-bar' method='get' action='/strains' role='search' aria-label='Filter strains'>
- search input with visible <label for> (name=search)
- type radio group under one <fieldset>/<legend> (All / Indica / Sativa / Hybrid, name=type)
- effect select (name=effect) and flavor select (name=flavor), each with a visible <label>
- min_thc / max_thc numeric inputs side-by-side, each with a visible <label>
- submit 'Filter' button plus a Reset control that clears every filter param, returning to /strains
- one <legend> per group; labels via for/id pairing

## Breakpoint behavior
- Mobile (<640px): collapsed <details class='filter-details'> disclosure, closed by default; summary reads 'Filters' with a badge showing the active param count; panel opens downward; one control per row
- Tablet (640-1023px): condensed top bar; search stays inline with the filter toggle; toggle opens an inline panel; no horizontal scroll
- Desktop (>=1024px): persistent left sidebar (~240px), always visible, controls stacked vertically; grid takes remaining width

## Empty state & reset
When the library reports zero matches, the empty state renders centered 'No strains found' with this component's Reset action (all params removed -> /strains). Grid integrity is preserved; no broken rows. The bar also shows an active-filter summary with a Reset link whenever any param is set.

## Accessibility
- role='search' on the form; every control has a visible <label>
- native <details>/<summary> on mobile for keyboard access; no custom collapse tricks
- controls min 48px height x 44px width; focus-visible ring at every breakpoint
- prefers-reduced-motion: no animated expansion; state changes via transforms only
- labels and controls meet 4.5:1 contrast against $bg-card at all breakpoints

## Boundaries
Write only components/filter-bar.md. Do not edit layouts/, assets/ or core/ design tokens. No fetch, no state management here: the bar is a controlled read/write of URL params; the library view owns filtering. The persistent educational disclaimer band lives in layouts/ and is out of scope for this component.
