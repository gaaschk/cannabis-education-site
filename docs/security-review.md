# Security review

2026-12-23, task t9. Scope: `src/`, `scripts/`, `test/`, dependencies, git history. Not reviewed: the unused code in `features/`, and hosting, which is not set up. Self-review by the author of the site; independent validation is a later task.

## Findings

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | high | `domutils` 3.2.2 (via `astro > svgo > css-select`): excessive CPU on crafted documents, GHSA-42h4-gpjh-8xhf | fixed: pnpm override to `^4.1.0` |
| 2 | high | `domutils`: GHSA-67qx-9g9r-35qr, `getFeed()` | fixed: same override |
| 3 | moderate x3 | `css-what`, same build-time path | open: the input is our own files, nothing runs in production |
| 4 | low | `esbuild` dev server file read, Windows only | open: not on Windows |
| 5 | low | No Content-Security-Policy | open: set it when a host is chosen |

The override forces a major version that `css-select` does not declare. Remove it once Astro's dependencies pick up a fixed version.

## Checked, nothing found

- One raw-HTML sink, the inline strain JSON in `/strains/`; `<` is escaped.
- The compare query string is only matched against known slugs.
- No raw HTML or external links in the articles; no external requests in `dist/`.
- No secrets in tracked or new files. The `.agentic-qe` private key is ignored and not in git history. The only remote is a private GitHub repository.

## Not a security finding (resolved by ADR-6)

`package.json` was changed at 17:33 from Astro `^6.4.8` to `^7.5.3`, not by this review. Astro 7 needs Node 22.23.4 or later and refuses to run on the default 22.17.0. Checks above ran on Node 22.24.0. The documents have since been updated.
