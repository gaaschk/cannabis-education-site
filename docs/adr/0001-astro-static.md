# ADR-1: Astro static output

- Status: Accepted; version superseded by ADR-6
- Date: 2026-12-23

## Context

Ten feature folders held unreconciled implementations. The f2 Node generator built; the Astro folders had no project setup. The architecture doc and features.md specify Astro.

## Decision

One Astro project at the repository root, static output. The owner chose it over keeping f2. Astro 6, because Astro 7 needs Node 22.23.4 and the development machine has 22.17.

## Consequences

Gains content collections and schema validation. Adds a dependency tree. features/ feeds no build. Revisit the version when Node is upgraded.
