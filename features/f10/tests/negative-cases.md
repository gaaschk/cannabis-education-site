# Negative and failure cases

All fixtures are fresh synthetic entries (2–3 strains, invented slugs and
values) committed under `tests/fixtures/`. Nothing below has been run.

| ID | Case | Setup | Action | Expected pass | Catches | Status |
|---|---|---|---|---|---|---|
| N1 | Empty search | fixture library | query `zzzz` | "No strains match your selection"; 0 cards; footer disclaimer intact; no console error | blank region, stale cards | planned |
| N2 | No-match filter | same | type=indica + flavour not on any indica | empty state, same as N1 | facet maths off-by-one | planned |
| N3 | Missing sources | strain with `thc` but `sources: []` | `content:lint` | non-zero exit naming file and field; no page emitted | unsourced numbers ship | planned |
| N4 | Malformed ranges | `min > max`; `thc 50`; `thc: {min: 8}` | lint | non-zero exit per rule | silent coercion | planned |
| N5 | Null + reviewed | `thc: null`, `status: reviewed` | build | build fails | `[NEEDS SOURCE]` on a reviewed page | planned |
| N6 | Off-vocabulary term | effect absent from `effects.txt` | lint/build | **decision needed**: schema says build fails, spec edge 7 says entry excluded (F3) | two rules, one fixture | unknown |
| N7 | Body length | 59, 60, 120, 121 words | lint | 59 and 121 fail; 60 and 120 pass | boundary mis-set | planned |
| N8 | Identity | `id` ≠ filename; duplicate id | lint | fail | broken URLs, duplicate pages | planned |
| N9 | Compare 1 | `ids=a` | load | one card/column, no empty state, footer present | phantom columns | planned |
| N10 | Compare 2 | `ids=a,b` | load | two rendered, third slot absent | layout gaps | planned |
| N11 | Compare 3 | `ids=a,b,c` | load | three rendered, table at ≥1024 | table overflow | planned |
| N12 | Compare 4 / 5 | `ids=a,b,c,d`, `ids=a,b,c,d,e` | load | first three only; `d`/`e` absent from DOM and from any fetch | extra ids leaking | planned |
| N13 | Compare junk | `ids=`, `ids=not-a-slug`, `ids=a,not-a-slug,c` | load | empty-state prompt / unknown dropped / two rendered; never a crash | unhandled undefined | planned |
| N14 | Broken internal link | education page links a renamed strain | `check:links` | fails uninstructed; passes once `_redirects` lists it | silent 404 | planned |
| N15 | JS disabled / unsupported browser | library and compare | disable JS | library still lists entries or shows a stated fallback; baseline must be declared (F6) | blank island | unknown |
| N16 | Missing index | `public/data/strains.json` absent | load | visible error state, not blank; footer still present | white page | planned |

Each row becomes a committed test once the behaviour is decided; rows marked
unknown need an owner decision first.
