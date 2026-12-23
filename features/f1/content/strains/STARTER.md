---
title: 'Starter Example (format demo, not a sourced strain)'
type: 'hybrid'
aka: []
thc:
  min: '[NEEDS SOURCE]'
  max: '[NEEDS SOURCE]'
  source: '[NEEDS SOURCE]'
cbd:
  min: '[NEEDS SOURCE]'
  max: '[NEEDS SOURCE]'
  source: '[NEEDS SOURCE]'
effects: []
terpenes: []
flavors: []
summary: 'Educational example only. This entry demonstrates the frontmatter format for an educational strain library and is not a sourced strain entry: no cannabinoid range, terpene, flavour or effect claim is made here. Every value must come from a cited dataset before this file is published. Cannabis effects are subjective and vary by person; nothing here is medical advice.'
source: '[NEEDS SOURCE]'
---

## What this file is for

`content/strains/` holds one Markdown file per strain. This example shows the required shape; it is not a strain entry and contains no sourced data.

Required fields: `title`, `type` (`indica` | `sativa` | `hybrid` — botanical shorthand, not a regulated classification), `thc`, `cbd`, `effects`, `terpenes`, `flavors`, `summary`, `source`.
Optional: `aka` — disambiguation for the same cultivar name with different chemistry and separate lab data; keep one entry per chemistry, with its own source, lab and date.

To fill it in honestly:

- Every numeric, terpene and effect claim needs a citation. If none exists, write `[NEEDS SOURCE]` — do not invent numbers or facts.
- `thc` / `cbd` ranges come from cited lab data. Ranges, not points: cultivar chemistry varies by phenotype, grow conditions and lab method. Bounds must satisfy min <= max.
- `effects` are commonly reported user experiences, never measurements. Example-only a-priori tokens (not sourced here): `calm`, `relaxed`, `happy`.
- `terpenes` and `flavors` are sensory descriptions, not evidence of an effect pathway; terpene research is early. Example-only tokens (not sourced here): `myrcene`; `earthy`, `sweet`.
- All tokens must come from `content/vocab/` (`effects.json`, `terpenes.json`, `flavors.json`) — unknown tokens fail validation.
- User-reported effect tags are never presented as measured outcomes; the UI labels them as commonly reported.
- `summary` is plain-language educational copy with no medical claims, no dosage, no treatment guidance.
- Disclaimer: educational content, not medical advice. Laws vary by jurisdiction; no jurisdiction-specific age or legal statement without a source.
