# Checks — documentation feature (f10)

Scope: the Documentation feature (assumptions, risks, open questions, build
order, verification commands, responsive breakpoints). Site-behaviour checks the
docs describe live in [negative-cases.md](negative-cases.md) and
[regression-gate.md](regression-gate.md).

Status key: **planned** = check written, not run · **evidenced** = a supplied
result exists · **unknown** = blocked on something missing. No check here is
evidenced: no `dist/`, no script, no build output and no dataset were supplied.
Requirement→check mapping follows
[specorator.md](https://github.com/Luis85/agentic-workflow/blob/develop/docs/specorator.md).

| AC | Must be true | Check | Method | Status |
|---|---|---|---|---|
| A1 assumptions | Assumptions stated once, each testable (data in content files, reviewer before publish, missing fields marked) | D1 heading scan of `docs/*.md` + `features/f10/**` | script, keyword sets | planned |
| A2 risks | Provenance, misreading ranges, unreliable labels all present | D2 grep for three named risk terms | script | planned |
| A3 open questions | Source dataset and review process both asked | D3 grep question list for both topics | script | planned |
| A4 references resolve | Every `(open question N)` in `docs/` points at a numbered item | D4 | script | planned — **currently fails**, see F1 |
| A5 build order | Ordered steps, each naming an artefact | D5 order present; steps 1–11 match `scripts/verify.md` | manual diff | planned |
| A6 commands | `docs/interfaces.md` and `scripts/verify.md` list the same commands in the same order, and each exists in `package.json` | D6 | script | unknown — `package.json` not supplied |
| A7 commands runnable | Every path named in docs resolves (Astro layout, components, `scripts/build-index.ts`, `_redirects`, `content/`) | D7 path-existence scan | script | unknown — repo not supplied |
| A8 breakpoints | `<640 / 640–1023 / ≥1024` documented, plus ≥44px targets, ≥16px body, no hover-only | D8 grep | script | planned |
| A9 breakpoints sampled | Sampled widths land inside documented bands; boundary widths 639/640/1023/1024 included (interfaces lists 320/768/1024/1440 only) | D9 | script | planned |
| A10 docs frozen | `docs/architecture.md`, `docs/content-schemas.md`, `docs/interfaces.md`, rules file unmodified; additions under `features/f10/` | D10 `git diff` vs baseline | CI | planned |
| A11 doc truth | Numbers quoted in docs recomputed from source in CI | D11 (pattern from [CannaGuide](https://github.com/qnbs/CannaGuide-2025)) | script | planned |

D1–D9, D11 are cheap greps over committed text; D10 is a diff gate. D6/D7
cannot be closed until the repo is visible.
