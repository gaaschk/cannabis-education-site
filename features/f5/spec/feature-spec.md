Education Section Implementation Spec

Routes
-----
GET /education → list categories
GET /education/:slug → education page
GET /strains → strain library
GET /strains/:slug → detail
GET /compare?strains=a,b,c → compare up to 3

Content Fields
--------------
Education markdown: title order section enum sourceNote optional. Body may contain [NEEDS SOURCE] tokens; renderer preserves them. Strain data consumed: type effects tag array thc_range/cbd_range min max text unit terpenes flavors description.

Write Boundaries
----------------
Do NOT modify: src/data/strain-lib.json src/styles/globals.css package.json API routes outside src/pages/education/ and src/pages/strains/. Only add/edit: spec/* markdown/* src/pages/education/* src/components/education/* src/lib/education*.ts

Edge Cases
----------
1. Missing terpene/flavour → Not recorded
2. No filter matches → No strains match your selection. Clear filters to view the library.
3. Compare less than 3 strains → render available gray unused slots with —
4. Compare more than 3 strains → truncate to first 3 banner: Only first three strains compared.
5. [NEEDS SOURCE] → must remain visible in HTML; CSS must not hide; announced via aria-live region
6. Disclaimer → always visible role note aria-live polite contrast 4.5:1 not behind modals/accordions

Accessibility & Disclaimer
-------------------------
- Inline disclaimer: Educational only laws vary by jurisdiction. This is educational content not medical advice.
- Disclaimer: role note aria-live polite focus-visible outline contrast 4.5:1
- [NEEDS SOURCE] markers: aria-describedby to hidden notes section visually muted screen-reader accessible
- Keyboard operability for all chips/tables focus management in modals
- Color not sole meaning carrier text conveys semantics
- Skip link bypasses header

Reversible Choices
----------------
- Markdown → JSON/i18n swap via renderer no layout coupling
- URL query filters → bookmarkable reversible without DB
- [NEEDS SOURCE] presentational layer → restylable per design system evolution