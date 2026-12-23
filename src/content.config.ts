// Decision: docs/adr/0003. Adding strains or articles: docs/sop.md.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { strainSchema, assertUniqueSlugs } from './lib/schema.js';
import indica from './data/indica.json';
import sativa from './data/sativa.json';
import hybrid from './data/hybrid.json';

const strains = defineCollection({
  loader: () => {
    const all = [...indica, ...sativa, ...hybrid];
    assertUniqueSlugs(all);
    return all.map((s) => ({ ...s, id: s.slug }));
  },
  schema: strainSchema,
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/education' }),
  schema: z.object({ title: z.string(), order: z.number(), sourceNote: z.string().optional() /* editorial only, never rendered */ }),
});

export const collections = { strains, education };
