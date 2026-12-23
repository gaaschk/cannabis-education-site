# Assumptions — Cannabis Strains Education Site (f10)

This feature assumes the following. Where an assumption is really a requirement, it is backed by a check in scripts/verify.md rather than asserted here.

## Build and hosting

- A static Astro build produces `dist/` as plain files, hosted on a CDN (Cloudflare Pages, Netlify, or GitHub Pages). There is no server runtime, database, or backend process — the brief rules out accounts, checkout, sales, and dispensing, and the build inherits that.
- Immutable asset caching is acceptable; rollback means redeploying a previous build. Anything that requires a running server violates the assumption and is out of scope.
- The build must stay dependency-light: no live strain API, no runtime third-party data dependency. Entries are committed to the repo.

## Content and validation

- Each strain is one Markdown file under `content/strains/<id>.md`; the filename **is** the stable id (kebab-case, never reused; renames go through `_redirects`).
- Frontmatter is validated by a Zod schema at build time before anything is produced; malformed or unknown-field entries fail the build rather than shipping an empty or wrong page.
- Effect, terpene, and flavour values must come from the vocabulary files (`content/vocab/*.txt`); unknown values exclude the entry.
- Every numeric value (THC/CBD ranges, terpene notes) needs a citable source; numbers with no `sources` are a build failure, and reviewed entries with `[NEEDS SOURCE]` do not ship.
- THC/CBD ranges are presented as "commonly reported" ranges, never as points, and never as dosing guidance.
- The body is a 60–120 word plain-language description; out-of-range bodies fail `content:lint`.
- Entries marked `status: draft` are excluded from production builds.
- Reviewed entries are only produced by a human reviewer — see docs/open-questions.md.

## Client (filter / search / compare)

- One small client island handles filtering, search, and compare; no per-page client framework, no server calls at runtime.
- The only file the client fetches is `public/data/strains.json`, generated at build time from the content files; adding or editing a strain never requires touching layout or templates.
- Filter counts are computed at build time, not in the browser; THC is bucketed (0–10, 10–20, 20+) rather than slider-driven.
- Compare state is URL-based (`/compare/?ids=a,b,c`): first three ids used, the rest ignored, no cookies or storage.
- The build uses plain static HTML plus that one island; no other JavaScript is introduced.

## Terminology and posture

- Prefer "cultivar" in educational copy, defining it once against the familiar word "strain"; the UI users search by "strain", so both are used.
- The site is educational and not medical advice (or legal/regulatory) advice; nothing in it is diagnosis, dosing, or a strain-specific efficacy claim.

## What this document does not assume

- It does not assume a source dataset exists (see docs/open-questions.md); it assumes entries are only reviewed once such a dataset is chosen and cited.
- It does not assume an adjudicator for disagreements between user-reported effect tags and the dataset.
- It does not assume a review/approval sign-off workflow exists today — it assumes one should exist before entries ship as `reviewed`.
