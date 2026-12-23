# Content fields consumed by the shell

## Education entry (shell-owned; /disclaimer)
- title (required)
- slug: "disclaimer"
- body (required, markdown): plain-language statement of what the site is, educational framing, not medical/legal advice
- sources[] (optional): { title, url, accessed }. Fields without a source carry [NEEDS SOURCE]
- lastReviewed (required, date)
Framing rules: educational, non-promotional; strain labels are commonly-described botanical shorthand, not definitive effect predictions; THC/CBD are reported ranges, not universal truths; hedge with "some users report", "common described as".

## Strain schema (library feature only; shell must tolerate presence/absence)
- name (required), type: indica | sativa | hybrid (required)
- effects[] (optional, hedged; [NEEDS SOURCE] if unsourced)
- thc_range / cbd_range: { min, max, unit = "%" } (optional; [NEEDS SOURCE] if missing)
- terpenes[] (optional), flavourNotes[] (optional)
- description (required), sources[] (required), lastReviewed (required)
Shell must not render, parse, or guess strain values; the library feature owns all of this.

## [NEEDS SOURCE] propagation
Any sourced-field gap surfaces as [NEEDS SOURCE] in the UI and in content files, and blockers listed in the owner's open questions must not silently ship as clean data.

## Boundary
Shell reads only the disclaimer entry (plus its sources). Everything else stays in library/education feature ownership.
