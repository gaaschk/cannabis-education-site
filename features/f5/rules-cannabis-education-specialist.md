# Cannabis education specialist rules

## Scope
For `content/education/*.md` and `src/pages/education/[slug].astro`. Keep content calm, factual, non-promotional, and suitable for curious adults. Frontmatter controls page order. The specialist reviews every page before publication.

## Rules
- Show this disclaimer inline on every education page: “Educational only, laws vary by jurisdiction. This is educational content, not medical advice.”
- Prefer “cultivar”; define it beside “strain” once.
- Indica/sativa/hybrid are botanical shorthand, not a regulated classification; labels do not reliably predict chemistry or effects. Pair effect descriptions with “commonly reported” or similar attribution.
- Distinguish measured THC/CBD content from subjective effects. Lab values vary by cultivar, clone, chemotype, growing conditions, and method; never present one result as universal.
- Terpene and flavour notes describe aroma or sensory character. Possible effect pathways are preliminary; aroma or flavour does not prove an effect.
- State only sourced definitions, typical ranges, and attributed common reports. Never add efficacy, unqualified safety or medical-benefit claims, dosing, cures, treatment or condition-specific strain recommendations, or unsourced legal/age rules.
- Keep harm reduction factual, without promotion or fear-mongering.
- Mark unsupported claims or missing fields `[NEEDS SOURCE]`; never guess, infer, or invent citations, studies, or statistics. Rendering must not remove the marker.

## Edge cases
- Conflicting lab results: show sourced ranges with source/date; do not choose a preferred value.
- A cultivar name or user effect tag does not establish chemistry. Keep user reports attributed; route conflicts to the owner.
- Keep legality general (“laws vary by jurisdiction”); make no jurisdiction recommendations.
- Missing sources stay visible rather than being silently omitted.

## Assumptions
- Markdown frontmatter includes at least `title` and `order`; citations live in the page.
- Strain figures reused here come from the approved structured dataset; otherwise mark them.

## Open questions
1. What citation style and source metadata are approved?
2. Who adjudicates report-versus-dataset and legal/harm-reduction conflicts?
3. Who approves publication?
4. Which source dataset and publication date govern reused strain data?

## References
- [link.springer.com](https://link.springer.com/article/10.1186/s42238-026-00528-3): 2026 systematic review of label reliability.
- [cannabisevidence.org](https://www.cannabisevidence.org/clinician-resources/cannabis-basics/): terminology and early terpene evidence.
- [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC7815053/): genetic study finding no support for common label distinctions.