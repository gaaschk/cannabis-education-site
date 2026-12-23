# Running and changing the site

## Run

Needs Node 22.23.4 or later and pnpm; `nvm use` picks the version in `.nvmrc`.

```sh
pnpm install
pnpm run dev       # local preview
pnpm run verify    # tests, build, checks; must pass before any change is accepted
pnpm run test:e2e  # browser layout checks, needs Chrome; also required
pnpm run preview   # serve the built dist/
```

## Add or change a strain

1. Edit the file in `src/data/` that matches its type. Fields: `architecture.md`, Interfaces.
2. `slug` is unique and never renamed (inbound links break).
3. Never invent a value. Use `null` or leave the field out; the site shows `[NEEDS SOURCE]`.
4. Put the dataset and date in `source`.
5. `pnpm run verify`.

## Add or change an article

1. Add `src/content/education/<name>.md` with `title` and `order`.
2. Mark unsupported claims `[NEEDS SOURCE]`. No dosing, medical or legality claims; see `../content-review.md` section 3.
3. `pnpm run verify`.

## Change the disclaimer

Edit `DISCLAIMER` in `src/lib/library.js`. Nothing else.

## When verify fails

| Message | Do this |
|---|---|
| `disclaimer missing` | Render the page through `Base.astro` |
| `broken link` | Fix the path or add the page |
| `banned phrase` | Reword the copy. Change the list only if the owner approves |
| content schema error | Fix the named field in the named entry |

## Decide something new

Add the next number in `adr/`, link it in `adr/README.md`. Supersede an old ADR instead of rewriting it.

## Publish

Not set up. Gates and rollback: `../release/release-plan.md`, `../release/rollback.md`.
