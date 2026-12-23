# Prior art and reuse (mission msn_52f59f769a5d7576e9bac314, task t1)

2026-12-23.

## Searched

- **ADRs:** none. No ADR file, and no ADR or Decision heading in `docs/`, `design/` or `features/`.
- **Ruflo memory:** `memory_list` reports 73 entries. The 50 listed are command logs, swarm audit and cost records. `memory_search_unified` returned 2 command logs. `agentdb_pattern-search` matched no pattern.
- **Claude memory** for this project: empty.

So there is no stored pattern to reuse; the reusable material is in the repository.

## Code

| Source | State | Reuse |
|---|---|---|
| `src/`, `test/`, `scripts/verify.js` | Current Astro site (Astro 7, committed); `pnpm run verify` passed | The base. Extend, do not restart |
| `features/f2` | Static build worked | Already ported: data, CSS, filter rules. Not ported: filter state in the URL |
| `features/f5/markdown` | Education copy | Already ported to `src/content/education` |
| `features/f6/src/styles/tokens.css`, `layouts/BaseLayout.astro` | Layout imports a broken `Disclaimer.astro` | Tokens and nav active state are candidates |
| `features/f1/content/vocab/*.json` | Not used by `src/` | Candidate for tag validation in `src/content.config.ts`; current tags differ, per `content-review.md` L2 |
| Other `features/` folders | Unreconciled, partly broken | Reference only |

## Documents

| Source | Holds | Caveat |
|---|---|---|
| `features.md` | Ten features with acceptance criteria | Paths and `?ids=` differ from `src/` |
| `docs/architecture.md` | Astro static decision; candidate for the first ADR | Markdown-per-strain not adopted; `src/` uses JSON |
| `docs/interfaces.md`, `docs/content-schemas.md`, `docs/content-schema.md` | Data contracts and checks | The three disagree with each other or with `src/content.config.ts` |
| `design/design-system.md`, `components.md`, `flows-and-screens.md`, `accessibility.md` | UI proposals, not approved | Not applied to `src/` |
| `content-review.md`, `disclaimer-visibility.md` | Wording rules and open legal questions | H3, disclaimer and range caveat applied; M2 open |
| `release/*.md` | Gates G1-G7, rollback | Written before the Astro build |

## Open

THC/CBD figures cite breeder listings; legal review; accessibility audit.
