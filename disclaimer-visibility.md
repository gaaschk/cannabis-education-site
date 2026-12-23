# Disclaimer visibility and canonical wording

Source inspection only; nothing run. Status means "present in supplied source", not "verified in a browser".

## Per-feature status

| Feature | Where the banner comes from | String used | Status |
|---|---|---|---|
| f2 | `renderPage` → `disclaimerBanner()`: index, /strains, /strains/[slug], /compare | “This content is educational only and is not medical advice.” | Present. No 404 page emitted, so error state has no banner. |
| f3 | `Disclaimer` in loading, error, not-found and success states | “This content is educational and not medical advice.” | Present in all four states. No jurisdiction line and no policy link. |
| f4 | `ComparePage` → `DisclaimerBanner`; `EmptyState` also embeds copy | “This content is educational and is not medical advice.” | Present on /compare. 404 route returns plain “Not found” — banner missing. `EmptyState.tsx` is invalid JSX. |
| f5 | `EducationDisclaimer`: /education, /education/[slug], not-found | “Educational only, laws vary by jurisdiction. This is educational content, not medical advice.” | Present in source. Markdown pages also repeat it as a blockquote — harmless duplication. |
| f6 | `BaseLayout` → `Disclaimer.astro` | raw markdown body; fallback “This website provides educational information…” | **Not rendering.** Missing frontmatter and `.findOne()` on a Promise block the build; banner never appears. |
| f8 | `Disclaimer.vue` | “This is educational content, not medical advice.” | Component only; mount point not supplied. `role="alert"` should be `role="note"`. |
| f9 | `DisclaimerBanner` on /, /strains, /education | long default string | Present on those three routes. No strain detail route, so /strains/[slug] unconfirmed. |
| f10 | `DISCLAIMER_V1.footer` mandated by `Base.astro` | “Educational content only. Not medical advice. Consult a healthcare professional for health concerns.” | `Base.astro` not supplied — unconfirmed. |

## Canonical wording (adopt once, assert verbatim in the release scan)

**Core, every page:** “This content is educational only and is not medical advice. Laws vary by jurisdiction.”

Add-ons where the page does more than orient:

- Page states cannabinoid ranges: “THC and CBD figures are reported ranges, not guarantees, and are not dosing guidance.”
- Page describes effects: “Effects are commonly reported user impressions, not measured outcomes.”
- Page mentions legality: “This is general orientation, not legal advice; verify the law where you are.”

## Visibility rules

- One banner per page, in flow immediately after the skip link and before main content; never collapsed, never modal, never hover-only.
- Text at least 16px, contrast 4.5:1 or better, not hidden by CSS or ARIA in any state (loading, empty, error, 404, no-JS).
- The same string must appear on 404, no-match and error states, which are the states most often missed.
- Release scan: one exact-string assertion across every emitted HTML file, including generated 404 and empty-state pages.

## Wording notes

- Do not use “consult a healthcare professional for health concerns” (f10) as the site-wide line: beside cannabis content it implies health-condition use. Keep the canonical line; if a health referral is wanted, keep it condition-neutral.
- Do not pair the disclaimer with a dosing or “use responsibly” imperative; the disclaimer states status, it does not instruct.
- The site is public and indexed, with unknown visitor age and no age gate. The disclaimer does not substitute for that constraint: no consumption imagery, no instructions, no encouragement anywhere the banner appears.
