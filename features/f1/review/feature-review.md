# Strain Content Data Feature Review

## Summary
Four defects found in generate-strains-json.js that break required behavior or risk real user harm.

## Defect 1: Zod schema incompatible with [NEEDS SOURCE]
File: scripts/generate-strains-json.js
Expression: thc: z.object({ min: z.number(), max: z.number(), source: z.string() })
Consequence: STARTER.md and any entry using [NEEDS SOURCE] for thc/cbd ranges fails Zod validation silently skipping the entry. Breaks the build pipeline for generating strains.json.
Expected: min and max should accept z.union([z.number(), z.string()]) per spec Use [NEEDS SOURCE] when no dataset is available.
Remedy: Change min/max types to z.union([z.number(), z.string()]).

## Defect 2: No handling of missing or malformed frontmatter
File: scripts/generate-strains-json.js
Expression: const { data } = matter(raw); followed by strainSchema.parse(data) (try/catch only wraps Zod parse)
Consequence: Files without valid frontmatter crash or produce {} data silently skipped with no distinction from invalid entries.
Expected: Script should gracefully handle missing malformed frontmatter with clear warnings.
Remedy: Wrap matter() call in try/catch; check data exists before validation.

## Defect 3: No min/max range validation
File: scripts/generate-strains-json.js
Expression: Zod schema validates types but not min <= max invariant
Consequence: Invalid ranges (min > max) could enter strains.json causing incorrect client-side filtering. Spec requires Range fields must satisfy min <= max.
Expected: Validation should reject entries where min > max for thc/cbd.
Remedy: Add Zod .refine() checking min <= max when both are numbers.

## Defect 4: Silent error hiding
File: scripts/generate-strains-json.js
Expression: catch (err) { console.error(...); } with no summary
Consequence: Operators cannot know how many entries were processed vs rejected. Risk of unnoticed data loss.
Expected: Build should report processed/total counts.
Remedy: Add counters and summary log line.

Conclusion: CHANGES REQUIRED
