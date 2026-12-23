# ADR-2: One disclaimer, owned by the layout

- Status: Accepted
- Date: 2026-12-23

## Context

Five different disclaimer strings existed and some routes had none.

## Decision

A single DISCLAIMER constant in src/lib/library.js, rendered by src/layouts/Base.astro. Pages cannot opt out. scripts/verify.js asserts the exact string in every emitted HTML file.

## Consequences

A wording change is one line. Every page must use Base.
