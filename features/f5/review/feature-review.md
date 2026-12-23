# Feature Review: Cannabis Education Section

## Summary
Review of the education section implementation against acceptance criteria and spec. Found 4 defects: critical build break on invalid frontmatter, missing code fence handling, fragile NEEDS SOURCE marker count, and non-deterministic note IDs.

## Defects

1. Critical: education.ts - validateFrontmatter throws on missing required fields, causing entire section to fail if any markdown file has incomplete frontmatter.

2. High: education.ts - renderMarkdownBody lacks code fence handling; backtick blocks not rendered as pre code elements.

3. Moderate: [slug].astro - markerCount uses regex matching class source marker that could miscount.

4. Low: NeedsSource.astro - Random UUID for note ID needs-source-note-crypto.randomUUID() changes on each render.

## Recommendations

1. Replace throw with skip/continue in validateFrontmatter so one bad file does not disable the section.

2. Add code-fence state tracker in renderMarkdownBody to wrap backtick content in pre code elements.

3. Count NEEDS SOURCE tokens in raw body before rendering, or track positions during rendering.

4. Use deterministic ID counter or text hash instead of crypto.randomUUID() for note IDs.