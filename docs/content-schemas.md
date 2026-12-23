> Superseded 2026-12-23: a design that was not built. See `architecture.md`, Interfaces.

# Content schemas

Two collections, both Markdown with YAML frontmatter, both validated by a Zod schema before the build produces anything.

## `content/strains/<id>.md`

The filename **is** the stable id (kebab-case, never reused). Renames go through `_redirects`.

| Field | Type | Rules |
|---|---|---|
| `id` | string | Must equal filename; enforced; unique |
| `name` | string | Display name |
| `aka` | string[] | Synonyms; searchable, not rendered |
| `type` | `indica` \| `sativa` \| `hybrid` | Required; a label, not a measurement |
| `effects` | string, 1–5 | From `content/vocab/effects.txt`; user-reported |
| `thc` | `{min,max}` \| `null` | Percent, `min ≤ max`; `null` renders `[NEEDS SOURCE]` |
| `cbd` | `{min,max}` \| `null` | Same rules |
| `terpenes` | `{dominant[], secondary[]}` | Names from `vocab/terpenes.txt` |
| `flavors` | string, 1–6 | From `vocab/flavors.txt` |
| `summary` | string ≤160 chars | Cards and search results |
| `sources` | `{title,url,retrieved}[]` | At least one whenever a number is present |
| `status` | `draft` \| `reviewed` | `draft` is excluded from production builds |
| `updated` | ISO date | |

Body = the plain-language description, 60–120 words. No dosing, no medical claims, no purchase language.

Example frontmatter — **placeholders, not data**:

```
id: example-hybrid
name: Example Hybrid
type: hybrid
effects: [relaxed]
thc: null
cbd: null
terpenes: { dominant: [], secondary: [] }
flavors: [berry]
summary: "Commonly described as…"
sources: []
status: draft
updated: 2026-12-20
```

## Build fails on

- Missing or unknown field; `id` ≠ filename; duplicate id
- Effect, terpene or flavour outside its vocabulary file
- `min > max`, or a value outside 0–45%
- More than 5 effects or 6 flavours
- Numbers present with no `sources`
- `[NEEDS SOURCE]` in anything marked `status: reviewed`
- Body word count out of range

## `content/education/<slug>.md`

Frontmatter: `title`, `summary`, `order` (integer, drives nav order), `sources[]`, `status`, `updated`. Body is plain Markdown; no components required.

Initial set: cannabis basics · terpenes, flavour and effect · common misconceptions · age and legality · harm reduction.

Hedging rules from the domain brief apply to every page: "commonly reported", ranges not points, terpene effect evidence is early, laws vary by jurisdiction. Unsupported statements get `[NEEDS SOURCE]`, never a guess. Prefer "cultivar", defined once against the familiar word "strain".
