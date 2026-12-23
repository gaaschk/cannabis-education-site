# Release plan — static educational strain site

**Status: NOT DEPLOYED. No build, test, or deployment has been run in this workspace.** No assembled artifact, `package.json`, `dist/` output, or citable dataset was supplied, so nothing below reports a passing gate.

*Observed* = read in supplied files. *Assumed* = inference. *Recommended* = proposal.

## 1. Observed blockers before any gate can be met

- **No single build.** Five unreconciled implementations exist: f2 static Node generator, f5 Astro education pages, f4 express compare, f9 Vite/React, f10 Astro spec/docs. Which one ships is *unknown*.
- **Disclaimer not universal.** f6 `Disclaimer.astro` has no frontmatter and calls `.findOne()` on a Promise (banner never renders); f6 `library.astro` frontmatter is malformed; f4 404 returns plain text; f9/f10 use different strings. Five wording variants exist.
- **Compare non-functional.** f2 compare never reads `?strains=`; f4 renders the table only (blank on mobile) and its row mapping is broken; f4 `EmptyState` is invalid JSX.
- **Content not release-safe.** f3 summaries carry insomnia claims; f5/f9 carry dosing language; f6 carries an unsourced age/legality assertion; f2 ranges cite breeder/seed-bank listings, not lab data.
- **Accessibility defects.** f8 filter chips `tabindex="-1"`; f8 StrainCard throws on a missing `strain_name`; f8 disclaimer uses `role="alert"`; f2 emits no 404 page.

## 2. Readiness gates

| # | Gate | Bar | Evidence | State |
|---|---|---|---|---|
| G1 | One build, clean | build exits 0 on the chosen entry point | none | **missing** |
| G2 | Internal links resolve | 0 broken links in emitted HTML | none | **missing** |
| G3 | Disclaimer on every generated page | canonical string verbatim on 100% of HTML, including 404, empty and error states | source inspection contradicts | **not met** |
| G4 | Responsive | no horizontal scroll, usable at 320/375, 640/768, 1024, 1440 | none; check is manual-only | **missing** |
| G5 | Accessibility sign-off | axe critical/serious = 0, keyboard pass | none | **missing** |
| G6 | Content sign-off | content-review H1–H4, M1–M4 applied; owner/counsel legal questions answered | open | **not met** |
| G7 | Data provenance | citable dataset named with publication date, or every figure shows `[NEEDS SOURCE]` | no dataset | **not met** |

**Tests run: none. Tests planned: all of the above. Gates met: none.**

## 3. Staged rollout (recommended, only after G1–G7)

Preview → limited → full, per [startupengineering.io](https://startupengineering.io/lab/skills/shipping-and-launch) and [manual.christiansoftware.org](https://manual.christiansoftware.org/en/topics/ci-cd-release-engineering/).

0. **Preview.** Unindexed host, `noindex`, internal reviewers only. Record the artifact hash.
1. **Limited exposure.** Smallest traffic slice the host supports; if the static CDN cannot split traffic, use a low-traffic window and a path prefix. SRE observes telemetry.
2. **Full.** Promote the same artifact hash; no rebuild between stages.

Stop at any stage on a threshold in `release/rollback.md`.

## 4. Next action

Do not publish. Fix the f6/f4 P0 defects and f2's compare/404 gaps, pick **one** build and **one** canonical disclaimer, then run G1–G7 with recorded evidence.

## 5. Draft PR summary (do not open or change)

> Release readiness for the static cannabis education site. Blocked: no unified build, disclaimer missing on several routes, compare view non-functional, medical/dosing/legality copy outstanding, no citable dataset. Adds release plan, rollback procedure, verification signals and draft release notes. No deployment performed.
