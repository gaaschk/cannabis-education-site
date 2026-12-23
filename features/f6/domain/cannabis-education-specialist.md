# Domain brief: cannabis education

This brief defines the rules, edge cases, assumptions, and open questions for the cannabis education domain as implemented by the Site Shell with Disclaimer feature. All content is educational, not medical, and must be grounded in sourced information. Where data is not sourced, mark it with [NEEDS SOURCE].

## What must get right
- Every factual claim must be source-based. Hedge claims that are not firmly supported by data. Do not imply medical efficacy, treatment, dosing, or cures.
- The site is informational, not medical advice. Do not provide dosing guidance, medical claims, or jurisdiction-specific medical rules.
- The disclaimer must be visible on every page via a shared component and the layout must own it, not individual pages.

## Terminology and framing
- Indica / Sativa / Hybrid: botanical shorthand rather than regulated classifications. Do not imply reliable prediction of effects or chemistry from these labels alone. Where used, pair with language that these labels are commonly described as, not definitive.
- Cultivar vs Strain: prefer cultivar while defining it next to the term strain, and use both appropriately.
- THC and CBD: represent measured cannabinoid content ranges per cultivar as reported; avoid single figures as universal truth. Acknowledge variability due to cultivar, clone, chemotype, grow conditions, and lab methods.
- Terpenes: responsible for aroma and flavour; current evidence linking terpenes to effects is preliminary. Flavour notes are sensory descriptions, not proof of effect.

## Content rules
- May state definitions, typical ranges, and commonly described effects if sourced.
- Must hedge uncertain data with phrases like some users report, commonly described as, ranges reported in lab data.
- Must never claim efficacy, safety, medical benefit, dosing, cures, or jurisdiction-specific legal rules without sourcing.
- [NEEDS SOURCE] must appear for any missing data fields and for any content that cannot be sourced.

## Edge cases
- Lab results for the same cultivar can vary; present ranges, not single points.
- A cultivar name does not guarantee a fixed chemistry or effects profile; phenotypes vary.
- Effect tags are subjective reports; present as commonly reported rather than measured facts. Label accordingly in the UI.
- Age and legality: state general statements about laws varying by jurisdiction; avoid making jurisdiction-specific recommendations.
- Harm reduction: present calm, factual information without alarm or promotional tone.

## Assumptions
- Strain data lives in structured content files and is reviewed before publish.
- THC/CBD ranges and terpene notes come from a provided, citable dataset; missing fields should be marked [NEEDS SOURCE].

## Open questions for the owner
1) What is the source dataset for strain entries and its publication date? 2) Who adjudicates conflicts between user-reported effects and dataset data? 3) Is there a formal review/approval step before new strain files go live? 4) Is there an approved citation style for educational pages? 5) How should the [NEEDS SOURCE] flag propagate to the UI and editors when data cannot be sourced?

## Governance and workflow notes
- Domain specialists review new strain entries prior to publish.
- All entries should include inline disclaimers where necessary and a global disclaimer flag on the page layout.
- Build and validation steps should verify presence of disclaimers and data source citations, and surface [NEEDS SOURCE] markers for missing fields.

Next steps for the owner: confirm the data source, approve the review workflow, and define citation style to be used across all educational pages.