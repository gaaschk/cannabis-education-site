/*
  Content schema for the education collection — shell-owned disclaimer entry
  plus any future education entries. The shell (BaseLayout via Disclaimer.astro
  and pages/disclaimer.astro) is the only consumer in this feature.

  No strain collection fields are added here; strain data is owned by the
  library feature. The body is markdown content rendered by Astro (it is the
  collection entry body, not frontmatter), so it cannot be validated as a
  frontmatter field. Missing optional fields are never invented; a caller
  must render [NEEDS SOURCE] instead.
*/
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const sourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().url().optional(),
  accessed: z.string().optional(),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/education' }),
  schema: z.object({
    // Frontmatter fields. The markdown body is the entry content itself.
    title: z.string().min(1),
    // Shell reads the entry with slug "disclaimer" (see pages/disclaimer.astro).
    // Required as a string here, not literal-constrained, so future education
    // entries can be added without touching this schema.
    slug: z.string().min(1),
    // Required date; YAML/JSON dates are coerced to Date.
    lastReviewed: z.coerce.date(),
    // Optional; absent sources are rendered as [NEEDS SOURCE], never filled in.
    sources: z.array(sourceSchema).optional(),
  }),
});

export const collections = { education };
