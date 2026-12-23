# Edge Cases: Strain Detail Page

Contract note: this page reads a single strain (`strains.json`, keyed by slug) and renders name, type, effects, terpenes, flavours, and summary. Search/filter and compare are consumed from elsewhere; this file documents how the detail page and its compare entry behave at the boundaries. Unknown or unsupported content is marked [NEEDS SOURCE] - never guessed. Every state below still renders the inline disclaimer.

## 1. Missing terpene notes (`terpenes` absent or empty)
Recommended UI: render the terpene section with a visible placeholder, e.g. '[NEEDS SOURCE]' or 'Profile incomplete; under review', alongside the label that reported terpene profiles are commonly described aromatic profiles, not proven effects. Do not substitute a generic terpene or leave the section silently blank.

## 2. Missing flavour notes (`flavours` absent or empty)
Recommended UI: identical to missing terpenes - visible '[NEEDS SOURCE]' placeholder, not a fabricated flavour list and not a blank gap. Keep the section heading so the layout stays stable.

## 3. Missing or empty required field (e.g. name or summary)
Recommended UI: do not render a half-finished profile as normal. Show an 'Incomplete strain profile - under review' state in place of the detail block, keep the slug/back link, and still render the Disclaimer. Never invent a summary.

## 4. No search/filter matches
Recommended UI: show an empty state with the active query/filters, a plain-language message ('No strains match these filters'), and a control to reset filters or return to the library. Do not present an empty library as a successful page and do not redirect.

## 5. Compare with fewer than three strains
Recommended UI: render the comparison grid with only the selected strain(s) filled in; remaining slots show dashed 'empty slot' placeholders and a hint that additional strains can be added. Do not error and do not fabricate a placeholder strain.

## 6. Attempt to compare more than three strains
Recommended UI: cap the comparison at three. On a fourth selection attempt, prevent the add and show an inline notice ('You can compare up to three strains') with the existing selected strains remaining intact and the CTA disabled or replaced by the notice. Do not silently truncate; make the cap explicit.

## Slug not found / load failure
Recommended UI: show the not-found or load-error state (distinct from an empty search result) with a way back to the library; never silently fall back to a blank or generic strain.

## Disclaimer and content invariants
Every state (loading, error, not-found, success, incomplete, empty, partial compare) must render the inline disclaimer: 'This content is educational and not medical advice.' Effect tags and cannabinoid figures stay hedged as commonly reported and are not efficacy claims. No state may claim medical benefit, safety, dosing, or a legal rule.