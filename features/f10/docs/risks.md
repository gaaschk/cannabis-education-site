# Risks — Cannabis Strains Education Site (f10)

Each risk below lists what it is, why it matters here, how it is mitigated, and which check covers it. Risks that are really requirements are backed by a command in scripts/verify.md rather than asserted in this doc.

## Provenance

- Every number on the site (THC/CBD ranges, terpene notes) needs a citable source. A number without a source is a claim the site cannot defend, and cannabis content is easy to overstate in both directions — understating THC/CBD helps no one, and overstating effects helps the wrong people.
- The schema requires `sources` whenever a number is present; a reviewed entry with `[NEEDS SOURCE]` does not ship; the build fails closed on missing sources.
- No dataset exists yet (see docs/open-questions.md). Entries only become `reviewed` once a source is chosen and cited in frontmatter. Until then, numbers are placeholders and status stays `draft`.
- Check: `pnpm run content:lint`. Never rewrite a number from memory to make an entry look complete.

## Misreading ranges

- THC/CBD ranges will be read as dosing guidance by people who should not use this site for dosing. Two strains in the same range can differ widely in effect; two lab results for one cultivar can disagree.
- Mitigations are structural, not verbal: ranges are labeled "commonly reported" (not points, not lab truth, not instructions); the disclaimer appears on every page via `Base.astro` (`variant="footer"`), strain-detail pages add `strain-inline`, and education pages add `education-inline`; no dose figures, no treatment claims, no strain-specific efficacy claims anywhere.
- "Typical range" must never become "take X" in the UI. If a field can be read as a recommendation, it is out of bounds and must be removed.
- Check: `pnpm run check:disclaimer` plus the manual review in scripts/verify.md.

## Unreliable labels

- Indica / sativa / hybrid is morphological shorthand, not a regulated classification; it does not reliably predict composition or effects ([springer.com](https://link.springer.com/article/10.1186/s42238-026-00528-3)).
- The filter stays — people search by label — but the caveat travels with the data: the type badge is presented with "commonly reported" language, and the strain-inline disclaimer states labels are shorthand.
- Effect tags are subjective reports, not measurements. Terpene-to-effect evidence is early ([pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC7819481/)); flavour notes are sensory descriptions, not proof of effect, and terpenes are presented as "typically associated with" associations, not causation.
- Source misalignment is real: phytochemical diversity does not line up with labels ([pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9119530/)). Do not cite a strain as "high in myrcene" without phrasing that separates composition evidence from reported effect.

## Renames and inbound links

- A strain file's name is its stable id; a rename breaks inbound links, shared `/compare/?ids=` URLs, and any external references.
- Renames do not happen in place. New id gets a fresh file, and a `_redirects` entry forwards the old id. `_redirects` is checked in and linted in CI.
- Do not reuse a retired id for a different strain, and do not silently edit the id in frontmatter — that produces a duplicate or orphaned page.

## Adjacent risks

- **Draft leakage.** `status: draft` entries are excluded from production builds. An accidental `reviewed` status ships unverified numbers; the human review step is the mitigation, and it is an open question (docs/open-questions.md).
- **Vocabulary drift.** Effect, terpene and flavour values must come from `content/vocab/*.txt`. A value outside the vocabulary excludes the entry at lint time; do not add ad-hoc strings to frontmatter.
- **Body out of range.** Bodies outside 60–120 words fail `content:lint`; this is the enforcement on the plain-language requirement rather than a style guide.
- **Overclaiming.** The single largest editorial risk is tone: "this strain is great for sleep" is a prohibited claim, not a fact. The hedge rules ("commonly reported", "some users report", ranges not points) are a requirement, not decoration.

Nothing in this doc is medical, legal, or regulatory advice. The disclaimer on every page is the floor, not the ceiling.
