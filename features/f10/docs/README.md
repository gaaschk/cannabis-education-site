# Documentation — Cannabis Strains Education Site (f10)

Public-facing educational website about cannabis strains and basics, aimed at curious adults. This is an informational guide, not a shop: no accounts, no checkout, no sales, no dispensing.

## Scope

- Browsable strain library (~40–60 entries, plus enough reviewed samples to start): type (indica / sativa / hybrid), typical effect tags, THC and CBD ranges, terpene and flavour notes, and a short plain-language description.
- Filter and search by type, effect, cannabinoid level and flavour; strain detail pages; side-by-side compare view limited to three strains.
- Educational section alongside the library: cannabis basics, how terpenes relate to flavour and effect, common misconceptions, and age, legality and harm-reduction notes.
- Static Astro build, one small client island for filter/search/compare; strain data held in structured content files so entries can be added without touching layout or templates.

## Doc sections

- docs/assumptions.md — assumptions the feature relies on (static build, Zod-validated Markdown frontmatter, one client island, no accounts/checkout, human review before status becomes reviewed).
- docs/risks.md — provenance, misreading of ranges as dosing guidance, unreliable indica/sativa/hybrid labels, and renames breaking inbound links via _redirects.
- docs/open-questions.md — source dataset and publication date, adjudication of user-reported effects vs dataset, review/approval step before new entries go live, approved citation style.
- scripts/verify.md — build and verification runbook (ordered build list and responsive breakpoints; see that file for commands).
- Broader repo documentation these build on: docs/architecture.md (Astro + content collections stack, data flow, build order, breakpoints), docs/content-schemas.md (Zod schemas for strains and education), docs/interfaces.md (disclaimer contract, build-time data contract, requirement-to-check mapping).

## Posture (read this first)

Every page carries a visible disclaimer that the content is educational and not medical advice. All copy follows the hedge rules: "commonly reported", "typical ranges", no dosing figures, no medical claims, no strain-specific efficacy claims. Labels (indica / sativa / hybrid) are shorthand, not measurements; terpene effect evidence is early; laws vary by jurisdiction. Unsupported numbers get [NEEDS SOURCE], never a guess, and every reviewed entry must cite its sources in frontmatter. These docs describe an educational guide. They are not medical, legal, or regulatory advice, and nothing in them should be treated as diagnosis or dosing guidance.

## Runbook

Use scripts/verify.md as the build and verification runbook. It lists the ordered build list and commands (install, content:lint, build, tsc, test, check:disclaimer, check:links, verify, check:responsive) plus the responsive breakpoints.
