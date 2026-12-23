# Architecture — public strain education site

Design only. Nothing here has been built, run, or verified.

## Stack decision

**Astro, static output, content collections; hosted as static files on a CDN (Cloudflare Pages, Netlify, or GitHub Pages).**

Why:
- One Markdown file per strain, frontmatter validated by a Zod schema at build time — a malformed entry fails CI instead of shipping an empty page.
- Zero JavaScript by default. The only client script is one filter/search/compare island. No server, database, accounts, or checkout — exactly the brief's constraint.
- Hosting is plain files: nothing to patch, immutable asset caching, rollback = redeploy a previous build.

Alternatives considered (all reversible):
- **Eleventy / Hugo** — equally viable, faster builds; rejected only because Astro gives typed content collections plus MDX for education pages without extra plugins.
- **Next.js static export** — more toolchain than a content site needs; we use none of its server features.
- **Live strain API** ([strainpedia.com](https://www.strainpedia.com/api/), [findmyseeds.com](https://www.findmyseeds.com/)) — rejected for 40–60 committed entries: adds a runtime dependency plus availability and ToS risk. Their field names (`thc_min`/`thc_max`, `terpenes`, `effects`, `flavors`) are used as precedent for our schema.

## Data flow (everything happens at build time)

```
content/strains/*.md ──┐
content/education/*.md ─┤ Zod validate → HTML into dist/
                        └ public/data/strains.json (items + facets)
browser: static HTML + one JSON fetch → filter / search / compare
```

No request leaves the origin. Adding a strain means adding a file.

## Build order

1. `Base.astro` layout + disclaimer (so no page can forget it)
2. Strain schema + 5 seed entries + `content:lint`
3. Library page: facets + search island
4. Strain detail pages
5. Compare view
6. Education pages
7. Wire `verify` into CI, then import the remaining entries

## Responsive breakpoints

Mobile-first, three steps:
- **<640px** — single column, filters collapse into a disclosure, compare renders as stacked cards rather than a table.
- **640–1023px** — two-column strain cards; compare still stacked.
- **≥1024px** — three-column cards, persistent left filter rail, compare as a table with a sticky label column.

Touch targets ≥44px, body text ≥16px, no hover-only affordances.

## Risks

- **Provenance.** Every number needs a citable dataset (open question 1). `sources` is required; the build fails without it.
- **Misreading.** Ranges can read as dosing guidance. Mitigation: disclaimer, "commonly reported" labels, no dose figures anywhere.
- **Classification.** Indica/sativa is morphological shorthand and does not predict effects ([cannagrow.wiki](https://www.cannagrow.wiki/strains/index), [link.springer.com](https://link.springer.com/article/10.1186/s42238-026-00528-3)). The type filter stays because people search by it; the caveat travels with the data.
- **Renames.** A renamed strain file breaks inbound links; `_redirects` is checked in and linted.
