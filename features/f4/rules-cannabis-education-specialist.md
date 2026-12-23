# Compare view: cannabis education domain rules

## Purpose
The compare view must let a curious adult see up to three cultivars side by side without implying that any strain is better, stronger, or medically useful.

## Rules
1. **Source-only display.** Render only fields present in the structured strain data. No guessed THC/CBD, no guessed terpene or effect notes. Missing or unverified fields show `[NEEDS SOURCE]` in the relevant cell.
2. **Labels are botanical shorthand.** Use a column header such as `Reported type`, or add a visible caveat. Indica/sativa/hybrid is not a regulated classification and does not reliably predict composition or effects. Do not present label-effect associations as fact; if a dataset includes them, hedge as “commonly reported by some users.”
3. **Cannabinoid values are ranges, not points.** Present THC and CBD as reported lab ranges, never as single universal figures. Do not calculate derived values such as THC:CBD ratio or totals unless the dataset supplies them. Never present higher THC as “stronger” or “better.”
4. **Effects are subjective reports.** Use a column header like `Commonly reported effects`. Do not rank, score, or recommend strains for conditions.
5. **Terpenes and flavours are sensory notes.** Do not connect terpenes to claimed effects in the comparison UI.
6. **No medical content.** No dosing advice, treatment claims, cures, or “use for X” wording anywhere in the compare view or its empty states.
7. **No jurisdiction advice.** If legality appears, keep it generic: “Laws vary by jurisdiction.” Unsupported specifics must not render.

## Edge cases
- `ids` absent or empty: show empty state “Add strains to compare” with a “Browse strains” link.
- More than 3 IDs: ignore excess IDs and keep URL order.
- Duplicate IDs: dedupe to one; a strain must not fill two columns.
- Unknown IDs: ignore them; if no valid IDs remain, show the empty state.
- Fewer than 2 valid unique IDs: show a selection-style empty state (open question: exact copy and whether a one-strain view is allowed).
- Missing field in one row: show `[NEEDS SOURCE]` in that cell; do not fall back to similar strains or fill from memory.

## Assumptions
- Strain data and per-field source metadata live in structured content files consumed as `strains.json`.
- Content review happens before publish; the compare view does not itself validate sources.
- Source dataset is citable; no citations, studies, or statistics are invented.

## Open questions
1. Which source dataset do strain entries draw from, and what is its publication date?
2. Should one valid strain render a single card or force the selection empty state?
3. Should source names be shown per cell/footer, or only via `[NEEDS SOURCE]`?
4. Is a shared label caveat enough, or must every cell repeat “commonly reported”?
5. Who adjudicates a conflict between a user-reported effect tag and the dataset?
