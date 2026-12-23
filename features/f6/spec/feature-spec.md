# Site Shell — Feature Spec (f6: Site Shell with Disclaimer)

Scope: shared layout, nav, visible disclaimer. Strain list/filter/search/compare, strain detail page, and education content bodies are other features (do not build here).

## Routes
- `/` — home (shell chrome, placeholder body)
- `/library` — library chrome only (list/filter/search/detail/compare = library feature)
- `/education` — education index chrome only (bodies = education feature)
- `/disclaimer` — full educational disclaimer page (shell-owned, authored from education content)
- 404 fallback — shell (nav + banner + footer) must still render

Contract: every page passes only { title } to the layout and never renders nav or the banner itself.

## Components
- src/layouts/BaseLayout.astro — owns <html>/<head> meta, tokens, skip link, primary nav (Brand / Library / Education / Disclaimer), <Disclaimer />, <main>, footer.
- src/components/Disclaimer.astro — full-width, non-collapsible banner: educational, not medical advice text + link to /disclaimer. Takes no props.
- Nav — 3 labeled links + brand home; active state from pathname; inside the layout, not pages.

## Reads / writes (boundaries)
- Shell reads: the education disclaimer entry only (see content-schema.md). If that entry is missing, the layout renders a built-in fallback banner so no page can omit the disclaimer.
- Shell writes: nothing to strain data, education bodies, or compare state.
- Must NOT modify: strain data/files, compare tray, search/filter, education content bodies, build/config files except the content schema addition.

## Edge cases
1. Missing optional strain fields (terpenes, flavour notes): shell never reads strain records; render code tolerates nulls; never invent values; [NEEDS SOURCE] propagates visually (see content-schema.md).
2. No search/filter matches: shell chrome unchanged (nav + banner + footer still render); the empty state belongs to the library feature.
3. Compare with <3 selections: compare UI (library feature) disables the compare action and shows a hint; no errors; shell untouched.
4. Compare >3: library feature blocks the add with a message; shell untouched.
5. Empty/missing disclaimer entry: layout falls back to a short built-in banner (always visible).
6. Nav target missing/404: fallback page still renders the shell; linked routes must exist.

## Accessibility + disclaimer (details in accessibility-disclaimer.md)
Semantic landmarks, skip link, banner above first content, visible without scroll, >= 4.5:1 contrast, keyboard operable, no color-only cues.

## Build order (deliverables)
1. tokens (src/styles/tokens.css if not present)
2. src/layouts/BaseLayout.astro
3. src/components/Disclaimer.astro
4. src/pages/index.astro
5. src/pages/library.astro
6. src/pages/education.astro
7. src/pages/disclaimer.astro
8. src/content/education/disclaimer.md (or .mdx, per education schema)
9. Smoke check: routes resolve; banner present on each route; console shows no missing-field errors

Out of scope: strain list, filters, search, compare, detail page, education content bodies, theme/design work beyond tokens.
