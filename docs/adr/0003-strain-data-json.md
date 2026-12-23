# ADR-3: Strain data as three JSON arrays

- Status: Proposed
- Date: 2026-12-23

## Context

f2 data was in JSON arrays by type and worked. The earlier design called for one Markdown file per strain.

## Decision

Keep src/data/{indica,sativa,hybrid}.json, validated at build by src/content.config.ts.

## Consequences

No conversion work. No per-entry review status or long prose. The dataset behind the THC and CBD figures is not chosen and blocks publishing.
