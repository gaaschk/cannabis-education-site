# Content review — educational site (end to end)

Reviewer: cannabis content legal & harm-reduction. Scope: public-facing educational copy. Basis: source inspection only; nothing was run or rendered, so visibility and build claims are unverified.

## 1. Disclaimer visible site-wide?

Source-level only. Not confirmed, and blocking:

- **f6** — `Disclaimer.astro` has no frontmatter and calls `.findOne()` on a Promise, so the banner never renders. "Every page carries a disclaimer" is false until fixed.
- **f4** — 404 route returns plain text `Not found`; no banner. **f2** emits no 404 at all.
- **f9** — no strain detail route exists, so `/strains/[slug]` has no disclaimer to confirm.
- **f8** — component exists but is `role="alert"`; assertive announcement on every page load interrupts screen-reader users. Change to `role="note"`. Mount point not supplied.
- **Five different strings** across f2/f3/f4/f5/f6/f8/f9/f10 (see disclaimer-visibility.md). Pick one canonical string; a release scan can only assert one.

## 2. Flags — required edits

**High — medical / dosing / legality**

- **H1 f3 strain summaries** — “Deep sedative useful for insomnia.” (hashplant); “Deep sedation for insomnia.” (dark-night); “Fast-acting physical relaxation for insomnia.” (Northern Lights). Conditional claims. Delete “useful for insomnia” / “for insomnia” and **replace each with:** “Commonly described as heavy and sleepy; some users report a sedating impression. Effects vary by person; nothing here treats or manages any condition.” *Jurisdiction: insomnia wording is a therapeutic claim under advertising/health-claim rules in most markets, including where cannabis itself is legal.*
- **H2 f6 disclaimer.md** — “Cannabis may be purchased or possessed only by adults in jurisdictions where it is legal.” **Replace:** “Cannabis is regulated differently in every country, state and locality. This site makes no statement about whether you may possess, buy or use it; verify the law where you are. [NEEDS SOURCE]” *No age threshold asserted; no single national answer implied.*
- **H3 dosing copy** — f5 education-basics “starting with low doses”; f5 legality-harm-reduction “Start low and go slow”; f9 education-data “in measured amounts”. **Delete all three. Replace with:** “This site does not give dosing guidance. If you choose to use cannabis, follow the law where you are and do not drive or operate machinery afterwards.”
- **H4 disclaimer wording** — inconsistent site-wide; canonical + add-ons in disclaimer-visibility.md.

**Medium — promotional, definite or unsourced**

- **M1 f3 promotional/definite-effect copy** (all rewrite to reported language):
  - “Legendary sativa.” → delete sentence.
  - “Award-winning sativa-dominant.” → “Sativa-dominant cultivar.”
  - “Potent hybrid” / “Heavy indica” → “Commonly listed hybrid” / “Indica cultivar commonly described as heavy”.
  - “Fast-acting cerebral energy for daytime use.” → “Some users report an energetic impression; onset varies by person.”
  - “Provides energetic cerebral buzz and talkative lift.” → “Some users report an energetic, talkative impression.”
  - “Delivers uplifted focus without heavy sedation.” → “Some users report a focused, uplifted impression.”
  - “Triggeres appetite” → “Some users report appetite stimulation.”
  - “Energetic mood lift without anxiety.” → “Some users report an energetic impression; others report anxiety — experiences vary.”
  - “Psychedelic creative lift.” → “Some users report a creative, uplifted impression.”
  - “Heavy couch-lock relaxation for evening use.” → “Some users report a heavy, relaxing impression.”
  - “buzz” → “impression”; “high” as a promised outcome → “reported effect”.
  *Jurisdiction: superlatives and potency framing (“potent”, “legendary”, “award-winning”) read as advertising; several markets restrict potency advertising even on educational sites.*
- **M2 f2 sources** — “Breeder and seed-bank listings, compiled 2026-10” is marketing, not lab data. Set `source` and both ranges to [NEEDS SOURCE] until an approved citable dataset is named. [NEEDS DATA]
- **M3 f2 AC/DC** — “High-CBD minimal psychoactive mild relaxation” → “Commonly listed with higher CBD than THC; some users report mild effects, others report psychoactive effects. [NEEDS SOURCE]”.
- **M4 f5 taxonomy** — “Three species are commonly recognized: Cannabis sativa, Cannabis indica, and Cannabis ruderalis.” → “Cannabis is commonly divided into C. sativa, C. indica and C. ruderalis; the taxonomy is debated and labels are not regulated. ([NEEDS SOURCE])”.

**Low — copy and data integrity**

- **L1** “Cultivares labels” → “Cultivar labels” (f9); f3 “Loading strain details&amp;amp;hellip;” renders a literal entity → “Loading strain details…”.
- **L2** f3 `flavours` contains effect words (“relaxed”, “euphoric”, “hungry”); effect tokens `upbeat, hungry, tingly, talkative, uplifted, aroused, social` are absent from `content/vocab/effects.json`; type `sativa-dominant-hybrid` is outside the indica/sativa/hybrid enum. Reject at build or map to vocab. Owner decision needed on `aroused` as a public facet.
- **L3** Names “Alaskan Thunder Fuck”, “Green Crack”, “AK-47”, “Pink Panties”. They are recorded cultivar names, but this is an indexed public site with unknown visitor age: do not feature them as headlines or imagery. Inclusion is an owner decision. [NEEDS DATA]

## 3. Prohibited phrasings

“useful for insomnia/anxiety/pain”, “treats”, “relieves”, “dose”, “start low, go slow”, “take X mg”, “strongest”, “best for”, “potent”, “award-winning”, “fast-acting”, “without anxiety”, “couch-lock”, “buzz”, “you may legally”, “legal in [place]”, “only by adults”, “clinically proven”, “lab-tested” without a lab citation.

## 4. Open legal questions — owner + counsel (not answered here)

1. Which jurisdictions’ advertising and health-claim rules govern the operator, given a public, indexed, no-age-gate site? [NEEDS DATA]
2. Is condition wording (“insomnia”, “anxiety”) prohibited for this operator? [NEEDS DATA]
3. Does the operator need an age-assurance notice or content warning on a public indexed site? [NEEDS DATA]
4. Which lab dataset and publication date replaces breeder listings? [NEEDS DATA]
5. Who adjudicates effect-tag conflicts and signs off before publish? [NEEDS DATA]

## 5. Confirmed with no flag

No cultivation, extraction or age-check-defeat instruction found. No accounts, checkout or dispensing. No strain-as-treatment recommendation. Legality pages use “laws vary by jurisdiction” and nowhere state that a reader may possess or buy.
