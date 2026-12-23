> Superseded 2026-12-23: describes files the site no longer builds from. See `sop.md`.

# Authoring guide

**Basis:** written by reading repository files. No command was run or tested. *Observed* = read in a supplied file; *Assumed* and *Recommended* are labelled.

## Which files feed the site (observed)

Two strain-authoring paths exist and disagree:

- **JSON arrays** — `features/f2/data/strains/{indica,sativa,hybrid}.json`, loaded by `features/f2/src/lib/library.js`, built by `features/f2/src/build.js`. This is the only path with a supplied static build and a loader that turns missing values into `[NEEDS SOURCE]`.
- **Markdown** — `features/f1/content/strains/*.md` plus `features/f1/scripts/generate-strains-json.js`. *Observed defect:* the generator's Zod schema requires numeric `thc.min/max`, so `[NEEDS SOURCE]` strings (as in `STARTER.md`) fail validation (`features/f1/review/feature-review.md`). Do not author here until fixed.

Not wired to any build: `features/f2/data/strains.json` (legacy string ranges, ignored by the loader) and the copies under `features/f3`, `f4`, `f9`, `f10`. Editing them changes nothing.

## Add or edit a strain (f2 path)

1. Add or edit one object in the file matching its `type`.
2. Fill fields per `docs/content-schema.md`; cite every range in `source`. Never invent a value — use `null` or omit it, and the UI shows `[NEEDS SOURCE]`.
3. Keep `slug` unique across all three files; the loader throws on duplicates and the build exits non-zero.
4. Run the build (below). No layout, template or component edit is needed.

Facets, search and compare derive from the merged list (schema doc). The loader does **not** validate effect/terpene/flavour tokens against `features/f1/content/vocab/*.json`, and does not reject `min > max` (it treats the range as missing). Both are manual review items.

## Add or edit an education article (observed, f5)

Education is Markdown under `features/f5/markdown/education-*.md`, read by `features/f5/src/lib/education.ts`. Frontmatter: `title`, `order`, `section`, optional `sourceNote`. Slug = filename minus `education-`. Invalid frontmatter throws and can fail the whole list (`features/f5/review-failures.md`); `[NEEDS SOURCE]` survives rendering. Note: the f2 build does not emit `/education` (`features/f2/src/build.js`); that route belongs to the f5 Astro pages. *Recommended:* settle one canonical location and wire it into the build.

## Disclaimer

Every page from `renderPage` in `features/f2/src/components/ui.js` carries `This content is educational only and is not medical advice.` The education component (`features/f5/src/components/education/EducationDisclaimer.astro`) uses a different sentence, and `f6`/`f9`/`f10` use others again. *Observed:* there is no single shared disclaimer component. *Recommended:* pick one string and component; tests must assert whichever ships.

## Build and preview (not run)

```sh
node features/f2/src/build.js                  # from repo root; writes features/f2/dist
python3 -m http.server 8080 --directory features/f2/dist
```

Open `http://localhost:8080/strains/`. Serve `dist/` as root; links are absolute. The f5 Astro build command is not supplied (*unknown*).

**Known gaps:** compare never reads `?strains=` at runtime; the cannabinoid facet filters THC only; an absent `aka` renders `[NEEDS SOURCE]` (`features/f2/review/feature-review.md`). No source dataset or citation style is chosen; external catalogues such as [leafly.com](https://www.leafly.com/info/cannabis-guide) and [cannalib.org](https://cannalib.org/api/) are not wired in (*observed*).
