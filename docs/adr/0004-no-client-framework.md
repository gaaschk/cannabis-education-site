# ADR-4: No client framework

- Status: Accepted
- Date: 2026-12-23

## Context

Only the library filter and compare view need script.

## Decision

Prerender everything; small scripts hide and unhide elements.

## Consequences

No framework dependency. Without JavaScript the library lists everything and compare does not work.
