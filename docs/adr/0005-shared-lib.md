# ADR-5: Filtering logic lives once

- Status: Accepted
- Date: 2026-12-23

## Context

f2 mirrored its filter rules by hand in an inline browser script.

## Decision

Pure functions in src/lib/library.js, imported by the build, the browser and the tests.

## Consequences

The module must stay free of DOM and Node APIs.
