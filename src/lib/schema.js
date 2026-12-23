// Strain record rules (build time only). Decision: docs/adr/0003.
import { z } from 'astro/zod';

const range = z
  .strictObject({ min: z.number().min(0).max(100), max: z.number().min(0).max(100) })
  .refine((r) => r.min <= r.max, 'min must not exceed max')
  .nullable()
  .default(null);
const text = z.string().trim().min(1);
const tags = z.array(text).default([]);

// Strict, so a misspelled key fails the build instead of showing [NEEDS SOURCE].
export const strainSchema = z.strictObject({
  id: z.string().optional(), // added by the loader
  name: text,
  slug: z.string().regex(/^[a-z0-9-]+$/),
  type: z.enum(['indica', 'sativa', 'hybrid']),
  thc_range: range,
  cbd_range: range,
  summary: text,
  source: z.string().nullish().transform((v) => v?.trim() || '[NEEDS SOURCE]'),
  aka: tags,
  effects: tags,
  flavors: tags,
  terpenes: tags,
});

export function assertUniqueSlugs(records) {
  const slugs = records.map((s) => s.slug);
  const dupe = slugs.find((s, i) => slugs.indexOf(s) !== i);
  if (dupe) throw new Error(`Duplicate strain slug: ${dupe}`);
}
