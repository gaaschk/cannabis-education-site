# User Flows and Screens

## Sitemap

- **Home**: Hero + navigation to library, education, and disclaimer.
- **Strain Library**: Browse/filter/search with empty/no-match states.
- **Strain Detail**: Description, effects, terpenes, and inline disclaimer.
- **Compare View**: Side-by-side comparison of up to 3 strains.
- **Education**: Basics, terpenes/flavour, misconceptions, legality, harm reduction.


## Home Page

**Layout**: Hero section with a calm, modern tone (e.g., *“Explore cannabis strains and basics—educational, not medical.”*). Navigation links to:
- **Strain Library** (primary)
- **Education** (secondary)
- **Disclaimer** (fixed footer)

**Responsive**: Mobile: stacked cards; Desktop: 3-column grid.


## Strain Library

**Filters**: Type (indica/sativa/hybrid), effects, THC/CBD buckets (0–10%, 10–20%, 20+%), flavours.

**Search**: Token-based (name, effects, flavours, terpenes).

**States**:
- **Loading**: Spinner + “Filtering…” text.
- **Empty**: *“No strains match your filters. Try broadening your search.”*
- **No Match**: *“No results for ‘[query]’. Try a different term.”*

**Keyboard Access**: Tab order follows visual order; filters collapse into a disclosure on mobile.

**Responsive**:
- **Mobile (<640px)**: Single-column cards, filters in a disclosure.
- **Tablet (640–1023px)**: Two-column cards.
- **Desktop (≥1024px)**: Three-column cards with persistent filter rail.


## Strain Detail

**Layout**:
- **Header**: Name, type, THC/CBD ranges (e.g., *“THC: 15–20% (commonly reported)”*), inline disclaimer.
- **Body**: Description, effects, terpenes, flavours.
- **Disclaimer**: *“This is educational content, not medical advice.”*

**States**:
- **Loading**: Spinner + “Loading details…”
- **Error**: *“Failed to load strain details. Try refreshing.”*

**Keyboard Access**: Headings, links, and interactive elements are focusable.

**Responsive**: Single-column layout on all viewports.


## Compare View

**Interaction**:
- **Add Strains**: Click “Compare” on strain cards or via URL (`/compare/?ids=a,b,c`).
- **Limit**: Only the first 3 IDs in the URL are used; excess IDs are ignored.
- **Clear**: “Clear” button removes all strains.

**Layout**:
- **Mobile (<640px)**: Stacked cards with a “Compare” header.
- **Tablet (640–1023px)**: Two-column table.
- **Desktop (≥1024px)**: Three-column table with sticky labels.

**States**:
- **Empty**: *“Add strains to compare.”*
- **Error**: *“Failed to load comparison.”*

**Keyboard Access**: Tab through strain cards and actions.


## Education Section

**Layout**: Ordered list of topics (basics, terpenes, misconceptions, etc.). Each page includes:
- **Header**: Topic title + disclaimer.
- **Body**: Markdown content with `[NEEDS SOURCE]` placeholders.

**Responsive**: Single-column layout on all viewports.


## Assumptions

1. **Strain Data**: Assumes structured content files (Markdown) with Zod validation.
2. **Disclaimer**: Assumes a shared component with variants for strain/education.
3. **Responsive**: Assumes mobile-first breakpoints (640px, 1024px).


## Missing Elements

1. **Source Dataset**: No dataset provided for strain entries (open question 1).
2. **Review Process**: No adjudication rules for conflicting data.
3. **Citation Style**: No approved style for educational pages.


## Tone and Wording

- **Modern and Calm**: Avoid stoner-culture or promotional language.
- **Hedging**: *“Commonly reported”*, *“ranges reported in lab data”*.
- **Disclaimers**: *“Educational only”*, *“laws vary by jurisdiction”*.