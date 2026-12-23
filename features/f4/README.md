# Compare View (features/f4)

A side-by-side comparison of up to three strains, driven entirely by URL parameters (`/compare/?ids=a,b,c`). Fully data-driven from `data/strains.json` — adding a strain never touches layout or templates.

## Status
Nothing in this folder has been run or tested in this environment. The commands below are the intended build/preview path, not verified. Note also that `data/strains.json` and `app.ts` are still outstanding; this README documents the contract they must satisfy.

## Build
From `features/f4/`, once dependencies are installed:

```sh
npx tsx app.ts
```

The app listens on port 3000 by default, or on the `PORT` env var if set. `app.ts` is the entry point (see its contract: `createApp()` registers `GET /compare`, serves static files, and wires the disclaimer middleware). It is not written yet — until it is, there is no runnable build for this feature.

## Preview
Static/local preview of the feature folder:

```sh
npx serve .
```

Then open `/compare/?ids=<id>,<id>,<id>` with real IDs from `data/strains.json`.

## Strain data (`data/strains.json`)
A JSON array of strain objects. The contract:

- `id`: string
- `name`: string
- `type`: `"indica"` | `"sativa"` | `"hybrid"`
- `thc_range`: string (reported lab range, never a point value)
- `cbd_range`: string
- `terpenes`: string[]
- `flavours`: string[]
- `effects`: string[] (hedged as commonly reported)
- `description`: string
- `source`: string

Missing or empty fields are allowed — the UI renders `[NEEDS SOURCE]` in that cell instead of inventing data.

## Adding a new strain
1. Edit `data/strains.json` and append an entry following the format above. Aim for roughly 40–60 entries.
2. Keep THC/CBD as reported lab ranges; no derived ratios, no numeric points, no rankings, no "stronger/better" framing.
3. Effects must be hedged as user-reported impressions, not medical or performance claims. Terpenes are sensory notes only — never tie them to claimed effects in the UI.
4. Never invent THC amounts, effects, flavours, or sources. If a value is unverified, omit it or leave an array empty; the compare view then shows `[NEEDS SOURCE]` for that cell.
5. No layout, template, or component changes are needed.

## Disclaimer
Every page produced by this feature must render the DisclaimerBanner with: `This content is educational and is not medical advice.` It is WCAG AA contrast, minimum 16px, screen-reader friendly. Do not remove it or weaken it.

## Compare route behavior
- Parse the `ids` query param (comma-separated), trim, dedupe keeping first occurrence, cap at 3 (URL order preserved).
- Drop unknown IDs. 0 valid → EmptyState (`no-strains`) with a Browse strains link to `/strains`.
- 1 valid → EmptyState (`selection`).
- >= 2 valid → ComparisonTable on desktop (>640px, sticky row labels, `role='table'`, `aria-label='Strain comparison'`) and stacked CompareCards on mobile/tablet (<=640px).

## Accessibility
- Keyboard focus styles and logical Tab order.
- `[NEEDS SOURCE]` cells announced via `aria-live='polite'`.
- Visible text labels carry meaning, never colour alone.
