# Domain brief: cannabis education

## What must get right

Every claim must survive a source-based accuracy check. We teach what is known, hedge what is only reported, and refuse what cannot be sourced. The site is informational, not medical: no dosing, no treatment claims, no cures, no strain recommendations for conditions.

## Terminology

- **Indica / sativa / hybrid**: botanical shorthand, not a regulated classification. Labels do not reliably predict composition or effects ([link.springer.com](https://link.springer.com/article/10.1186/s42238-026-00528-3)). Always pair the label with "commonly reported" language.
- **THC (delta-9-THC)**: psychoactive cannabinoid. **CBD**: non-intoxicating. Measured content varies by cultivar, clone, chemotype, grow conditions, and lab method; never present a single lab figure as universal truth.
- **Terpenes**: aromatic compounds behind scent/flavour; effect-pathway evidence is preliminary ([pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC12251074/)). Flavour notes are sensory descriptions, not proof of effect.
- Prefer **cultivar** in educational copy; define it next to the familiar term "strain" once, then use both.

## Content rules

- **May state (sourced):** definitions, typical ranges, commonly reported effects, that labels are unreliable, that terpene research is early.
- **Must hedge:** "some users report", "commonly described as", "ranges reported in lab data".
- **Must never state:** efficacy, safety, medical benefit, dosing, cures, unsourced legal rules, or any strain-specific number or effect we cannot source.
- Unsupported fields get `[NEEDS SOURCE]`, never a guess. Never invent citations, studies, or statistics.

## Edge cases

- Two lab results for one cultivar can differ; show ranges, not points.
- A cultivar name does not guarantee chemistry — phenotypes vary.
- Effect tags are subjective reports, not measurements; label them as such in the UI (e.g., "commonly reported").
- Age/legality: keep general ("laws vary by jurisdiction"); never recommend jurisdictions or assert rules we cannot source.
- Harm reduction: calm and factual; no fear-mongering, no promotion.

## Assumptions

- Strain data lives in structured content files; the specialist reviews every entry before publish.
- THC/CBD ranges and terpene notes come from a provided, citable dataset; missing fields show `[NEEDS SOURCE]`.

## Open questions for the owner

1. Which source dataset do strain entries draw from, and what is its publication date?
2. Who adjudicates a conflict between a user-reported effect tag and the dataset?
3. Is there a review/approval step before new strain files go live?
4. Is there an approved citation style for educational pages?