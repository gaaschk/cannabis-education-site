// Decision: docs/adr/0003. Adding strains or articles: docs/sop.md.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import indica from './data/indica.json';
import sativa from './data/sativa.json';
import hybrid from './data/hybrid.json';

const range = z
  .object({ min: z.number().min(0).max(100), max: z.number().min(0).max(100) })
  .refine((r) => r.min <= r.max, 'min must not exceed max')
  .nullable()
  .default(null);
const tags = z.array(z.string()).default([]);

const strains = defineCollection({
  loader: () => {
    const all = [...indica, ...sativa, ...hybrid];
    const slugs = all.map((s) => s.slug);
    const dupe = slugs.find((s, i) => slugs.indexOf(s) !== i);
    if (dupe) throw new Error(`Duplicate strain slug: ${dupe}`);
    return all.map((s) => ({ ...s, id: s.slug }));
  },
  schema: z.object({
    name: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    type: z.enum(['indica', 'sativa', 'hybrid']),
    thc_range: range,
    cbd_range: range,
    summary: z.string().min(1),
    source: z.string().nullish().transform((v) => v || '[NEEDS SOURCE]'),
    aka: tags,
    effects: tags,
    flavors: tags,
    terpenes: tags,
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/education' }),
  schema: z.object({ title: z.string(), order: z.number(), sourceNote: z.string().optional() /* editorial only, never rendered */ }),
});

export const collections = { strains, education };
