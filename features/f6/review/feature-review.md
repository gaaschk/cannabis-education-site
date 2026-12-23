# Feature review: Site Shell with Disclaimer (f6.pf-2)
Scope: shell only. Never treat claimed test results as verified; nothing here was run.

## Observations (prioritised)

### P0 - Builder-breaking
1. src/components/Disclaimer.astro - missing frontmatter. The file begins 'import { getCollection } from 'astro:content';' with no --- delimiters, so imports/constants never execute and markup expressions are evaluated with undefined bindings. Additionally, 'const disclaimerEntry = await getCollection('education').findOne(...)' calls .findOne() on the Promise returned by getCollection(), which does not have findOne - a build-time TypeError. Every route renders <Disclaimer />, so the whole site fails to build or the banner never renders. Expected: layout reads the education/disclaimer entry (fallback banner when missing). Fix: wrap all imports/constants in a --- ... --- frontmatter block; 'const entries = await getCollection('education'); const entry = entries.find(e => e.data.slug === 'disclaimer' || e.id === 'disclaimer');' - never .findOne.
2. src/pages/library.astro - malformed frontmatter. Opening marker is '---// ...' and closing is '---<', the import is glued onto the same comment line as the route description (with literal \n sequences), so the import never runs and <BaseLayout> is undefined. /library 404s. Fix: proper --- frontmatter with the import on its own line, closing --- on its own line, and <BaseLayout title='Library'> on the next line.

### P1 - Behaviour / layout
3. src/components/Disclaimer.astro <style> - '.disclaimer-banner { margin: 0 calc(-1 * var(--space-4)); }' gives negative horizontal margins on every page, pushing the banner 16px past the body on each side and producing horizontal scroll at every width including 375px. Expected: banner contained and readable at all breakpoints. Fix: remove the negative margins; use full-bleed banner with an inner max-width: var(--measure) container, or drop the margin entirely.
4. src/components/Disclaimer.astro - renders raw markdown body: '{disclaimerEntry ? disclaimerEntry.body : '...'}'. The entry body contains '**educational, non-promotional guide**' markdown syntax and '[NEEDS SOURCE]' literals, all displayed as raw text on every page. Expected: visible, plain-language banner statement. Fix: render the built-in short statement (or a plain-text summary) instead of the markdown body; keep the entry-body path only for the /disclaimer page where rendering is explicit.

### P2 - Non-blocking
5. Tokens claim contrast >= 4.5:1 ('--color-banner-*' comment). Not verified - requires design review and automated contrast check.
6. src/pages/disclaimer.astro - defensive render/raw-body fallback and [NEEDS SOURCE] rendering are sound and keep the shell honest when the entry is missing; no change needed.
7. Tests/feature-tests.md lists NC-03/04/05/06 (compare cap, search, strain fields) - those belong to the library feature, not this shell; not reviewable here.
8. Banner is a direct body child (not inside <main>) - acceptable for accessibility, banner is always visible above the fold.

## Failure modes seen
- Missing or malformed disclaimer entry: currently the build fails (P0-1); after the fix, NC-01 fallback path should trigger.
- Broken internal links: nav targets /library, /education, /disclaimer - /library is broken by P0-2.
- Malformed content data: schema (z.coerce.date, slug min 1, min 1 titles) rejects bad entries at build - fail-loud, acceptable.
- Empty result sets: library placeholder is data-independent; empty state is library-feature scope.

## Unverified
- Build success, contrast, skip link focus, keyboard operability, viewport rendering at 375/768/1440px, all marked release-unverified in tests/feature-tests.md.

## Recommendation: CHANGES REQUIRED
Fix P0-1 and P0-2 first (both must compile for any page to render), then P1-3/P1-4. Do not ship until /, /library, /education, /disclaimer, 404 all render the banner and nav.
