# Library Browse: Search & Filters

## Pages

- GET /strains – Browse library with facets search reset
- GET /strains/:slug – Strain detail with [NEEDS SOURCE] markers
- GET /compare?strains=a,b,c – Side-by-side comparison max 3
- GET /education – Cannabis basics terpenes misconceptions legality

## Content Fields (from strains.json)

Required per entry: name slug type thc_range cbd_range summary source. Optional: aka effects flavors terpenes. Missing optional fields render [NEEDS SOURCE]

## Education section uses education.json with topics definitions and disclaimer copy

## Routes & URLs

| Route | Description |
| /strains | Library browse with active filters preserved in URL query |
| /strains/:slug | Individual strain page |
| /compare | Up to 3 strains via ?strains=slug1,slug2,slug3 |
| /education | Static educational content |

## Facets (dynamic from strains.json)

- Type: indica / sativa / hybrid
- Effect tags: hedged language commonly reported some users report
- Flavour notes: sensory descriptions not claims
- THC/CBD: always min-max ranges never single figures
- Reset control clears all facets

## Search

Matches name aka effects flavors terpenes summary in-memory. Zero results show No strains match your filters

## Edge Cases

1. Missing terpene/flavour [NEEDS SOURCE] marker
2. No filter matches No strains match your filters
3. Compare fewer than 3 strains show available side-by-side prompt to add more
4. Compare more than 3 strains clamp to first 3 warn Compare limited to 3 strains
5. No citable source on any field visible [NEEDS SOURCE] tag
6. Phenotype variation note present on every entry

## Accessibility & Disclaimer

- Every page persistent banner This content is educational only and is not medical advice
- Color contrast 4.5:1 text 3:1 UI components
- Keyboard navigable filters Tab Enter Space
- Screen reader labels on all faceted controls
- Focus returns to search bar after filtering
- Touch targets minimum 44x44px
- [NEEDS SOURCE] announced as additional information

## Tone

Modern calm No stoner-culture imagery promotional language or efficacy claims Evidence-sourced hedged where subjective

## Write Boundaries

Create new files only. Do not modify layout navigation or build config unless extending for these routes

