#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { z } from 'zod';

const STRAINS_DIR = path.resolve('content/strains');
const OUTPUT_DIR = path.resolve('public/data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'strains.json');

const strainSchema = z.object({
  title: z.string(),
  type: z.enum(['indica', 'sativa', 'hybrid']),
  thc: z.object({ min: z.number(), max: z.number(), source: z.string() }),
  cbd: z.object({ min: z.number(), max: z.number(), source: z.string() }),
  effects: z.array(z.string()),
  terpenes: z.array(z.string()),
  flavors: z.array(z.string()),
  summary: z.string(),
  source: z.string(),
  aka: z.array(z.string()).optional()
});

const files = fs.readdirSync(STRAINS_DIR).filter(f => f.endsWith('.md'));
const results = [];

for (const file of files) {
  const filepath = path.join(STRAINS_DIR, file);
  const raw = fs.readFileSync(filepath, 'utf-8');
  const { data } = matter(raw);
  try {
    const validated = strainSchema.parse(data);
    results.push({ slug: file.replace('.md', ''), ...validated });
  } catch (err) {
    console.error(`[generate-strains-json] Validation failed for ${file}:`, err.errors);
  }
}

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(results, null, 2));