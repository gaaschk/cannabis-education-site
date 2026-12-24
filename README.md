# Cannabis education site

Static Astro site. The site lives in `src/`; `features/` holds the earlier per-feature drafts and feeds no build.

Needs Node 22.23.4 or later (`nvm use` picks the version in `.nvmrc`).

```sh
pnpm install
pnpm run dev      # local preview
pnpm run verify   # tests, build, then disclaimer / link / banned-phrase checks
pnpm run test:e2e # browser checks (axe, target size, filters, columns), needs Chrome
```

CI (`.github/workflows/ci.yml`) runs `verify` and `test:e2e` on every push and pull request.

- Strains: `src/data/*.json`, validated in `src/content.config.ts`.
- Education: `src/content/education/*.md`.
- Disclaimer: `DISCLAIMER` in `src/lib/library.js`, rendered by `src/layouts/Base.astro`.

Design: `docs/architecture.md`. Requirements: `docs/spec.md`. Decisions: `docs/adr/`. Running and changing: `docs/sop.md`.
`features.md`, `design/`, `release/` and the content review notes were written before this site and may not describe it.

## Deploy (Mac mini)

Each push to `main` that passes CI publishes `ghcr.io/gaaschk/cannabis-education-site` (amd64 and arm64), tagged `latest` and with the commit SHA.

On the mini, with a copy of `compose.yaml`:

```sh
docker login ghcr.io               # once; a classic token with read:packages
docker compose pull && docker compose up -d
```

The site listens on `http://127.0.0.1:8095` (change with `PORT`); point the Cloudflare tunnel's hostname there. Roll back with `TAG=<commit sha> docker compose up -d`.

## Open before publishing

- THC/CBD figures cite breeder and seed-bank listings, not lab data.
- `[NEEDS SOURCE]` claims in the education pages.
- Legal review: advertising and health-claim rules, age notice.
- A person's keyboard and screen reader check (automated axe checks pass).
