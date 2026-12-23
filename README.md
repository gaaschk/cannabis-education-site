# Cannabis education site

Static Astro site. The site lives in `src/`; `features/` holds the earlier per-feature drafts and feeds no build.

Needs Node 22.23.4 or later (`nvm use` picks the version in `.nvmrc`).

```sh
pnpm install
pnpm run dev      # local preview
pnpm run verify   # tests, build, then disclaimer / link / banned-phrase checks
```

- Strains: `src/data/*.json`, validated in `src/content.config.ts`.
- Education: `src/content/education/*.md`.
- Disclaimer: `DISCLAIMER` in `src/lib/library.js`, rendered by `src/layouts/Base.astro`.

Design: `docs/architecture.md`. Requirements: `docs/spec.md`. Other files in `docs/` predate this layout.

## Open before publishing

- THC/CBD figures cite breeder and seed-bank listings, not lab data.
- `[NEEDS SOURCE]` claims in the education pages.
- Legal review: advertising and health-claim rules, age notice.
- Accessibility audit not run.
