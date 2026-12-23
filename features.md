# Features

## 1. Strain Content Data
**User need**: Author and validate structured strain entries for the library.

**Owned files**:
- `content/strains/*.md` (Markdown with Zod-validated frontmatter)
- `content/vocab/effects.txt`, `flavors.txt`, `terpenes.txt`
- `scripts/build-index.ts` (generates `public/data/strains.json`)

**Dependencies**: None (foundational).

**Acceptance criteria**:
- 5 seed entries pass schema validation (`pnpm run content:lint`).
- `strains.json` includes `id`, `name`, `type`, `effects`, `terpenes`, `flavors`, `thc`, `cbd`, `summary`, `url`, and facets.
- `[NEEDS SOURCE]` appears for missing data.
- Build fails on invalid fields, missing sources, or out-of-range values.

**Open questions**:
- Source dataset for strain entries (open question 1).
- Review process for conflicting data.

---

## 2. Library Browse with Search & Filters
**User need**: Browse and filter strains by type, effect, cannabinoid, and flavour.

**Owned files**:
- `src/pages/library.astro` (page template)
- `src/components/Filters.astro`, `Search.astro` (reusable components)
- `src/lib/facets.ts` (filter logic)

**Dependencies**: Strain Content Data (feeds `strains.json`).

**Acceptance criteria**:
- Filters render facets from `strains.json` (type, effect, flavour, THC buckets).
- Search matches `name`, `aka`, `effects`, `flavors`, `terpenes`, `summary`.
- Empty state shows *“No strains match your filters”* with reset button.
- Mobile filters collapse into a disclosure.

---

## 3. Strain Detail Page
**User need**: View detailed strain information with inline disclaimer.

**Owned files**:
- `src/pages/strains/[id].astro` (dynamic page)
- `src/components/StrainDetail.astro`

**Dependencies**: Strain Content Data, Disclaimer Component.

**Acceptance criteria**:
- Page loads strain data from `strains.json` and renders `name`, `type`, `effects`, `terpenes`, `flavors`, `summary`, and `[NEEDS SOURCE]` warnings.
- Inline disclaimer reads *“This is educational content, not medical advice.”*
- Loading/error states show spinners or *“Failed to load strain details.”*

---

## 4. Compare View
**User need**: Compare up to 3 strains side-by-side.

**Owned files**:
- `src/pages/compare.astro` (page template)
- `src/components/CompareTray.astro`, `ComparisonTable.astro`

**Dependencies**: Strain Content Data, Strain Detail.

**Acceptance criteria**:
- URL `/compare/?ids=a,b,c` loads 3 strains (ignores excess IDs).
- Mobile/tablet: stacked cards; desktop: table with sticky labels.
- Empty state shows *“Add strains to compare”* with *“Browse strains”* link.
- `[NEEDS SOURCE]` appears for missing data.

---

## 5. Education Section
**User need**: Host educational content on cannabis basics, terpenes, etc.

**Owned files**:
- `content/education/*.md` (Markdown with frontmatter)
- `src/pages/education/[slug].astro`

**Dependencies**: None (foundational).

**Acceptance criteria**:
- Pages render ordered by `order` field in frontmatter.
- `[NEEDS SOURCE]` appears for unsupported claims.
- Disclaimer reads *“Educational only, laws vary by jurisdiction.”*

---

## 6. Site Shell with Disclaimer
**User need**: Enforce disclaimer on every page and provide navigation.

**Owned files**:
- `src/components/Disclaimer.astro` (shared component)
- `src/components/Nav.astro`
- `src/layouts/Base.astro` (layout template)

**Dependencies**: All features (layout wraps all pages).

**Acceptance criteria**:
- Disclaimer appears on every page (footer variant).
- Navigation links to library, education, and disclaimer.
- `check:disclaimer` passes (no missing disclaimer).

---

## 7. Responsive Layout
**User need**: Adapt layout to mobile, tablet, and desktop breakpoints.

**Owned files**:
- `src/styles/globals.css` (breakpoint definitions)
- `src/components/*` (responsive variants)

**Dependencies**: All features (applies to all components).

**Acceptance criteria**:
- Mobile (<640px): single-column cards, filters in disclosure.
- Tablet (640–1023px): two-column cards.
- Desktop (≥1024px): three-column cards, persistent filter rail.
- No horizontal scroll on any viewport.

---

## 8. Accessibility & Interaction
**User need**: Ensure WCAG 2.1 AA compliance and keyboard/motion support.

**Owned files**:
- `src/styles/accessibility.css`
- `src/components/*` (focus/keyboard logic)

**Dependencies**: All features (applies globally).

**Acceptance criteria**:
- Focus ring visible on interactive elements.
- Skip link on every page.
- `prefers-reduced-motion` disables animations.
- Touch targets ≥44px, no hover-only affordances.

---

## 9. Build & Validation
**User need**: Validate content, generate assets, and verify correctness.

**Owned files**:
- `package.json` (scripts)
- `scripts/build-index.ts`, `scripts/verify.ts`

**Dependencies**: All features (runs after all content is authored).

**Acceptance criteria**:
- `pnpm run verify` passes (lint, build, disclaimer, links).
- `strains.json` is generated and matches schema.
- No broken links or missing disclaimers.

---

## 10. Documentation
**User need**: Document assumptions, risks, and open questions.

**Owned files**:
- `docs/architecture.md` (design rationale)
- `docs/content-schemas.md` (Zod schemas)
- `docs/interfaces.md` (data contracts)

**Dependencies**: None (foundational).

**Acceptance criteria**:
- Documents risks (provenance, misreading ranges, unreliable labels).
- Flags open questions (source dataset, review process).
- Describes build order and verification commands.