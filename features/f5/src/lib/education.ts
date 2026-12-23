// Build-time loader/renderer for the education Markdown pages.
// Markdown is the approved source of truth for education content; this file
// parses it and produces render-ready page objects. The Markdown -> HTML
// renderer is deliberately isolated here so the layout never couples to the
// source format (a Markdown -> JSON/i18n swap only touches this file).
//
// [NEEDS SOURCE] tokens are preserved verbatim and wrapped in a span with
// class source-marker; the renderer never strips, rewrites, or fades them.
// Page-level disclaimer and aria-live announcements live in the page
// components (EducationDisclaimer.astro / NeedsSource.astro), not here.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface EducationFrontmatter {
  title: string;
  order: number;
  section: 'basics' | 'terpenes' | 'misconceptions' | 'legality' | 'harm-reduction';
  sourceNote?: string;
}

export interface EducationPage {
  slug: string;
  title: string;
  order: number;
  section: string;
  sourceNote?: string;
  body: string;
  html: string;
}

const SECTION_VALUES = ['basics', 'terpenes', 'misconceptions', 'legality', 'harm-reduction'] as const;

const MARKDOWN_DIR = fileURLToPath(new URL('../../markdown/', import.meta.url));

function slugFromFilename(filename: string): string {
  const stem = filename.replace(/\.md$/i, '');
  return stem.startsWith('education-') ? stem.slice('education-'.length) : stem;
}

function parseFrontmatter(raw: string): { data: Record<string, string | number>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const frontmatter = match[1];
  const body = match[2];
  if (frontmatter === undefined || body === undefined) return { data: {}, body: raw };
  const data: Record<string, string | number> = {};
  for (const line of frontmatter.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colon = trimmed.indexOf(':');
    if (colon === -1) continue;
    const key = trimmed.slice(0, colon).trim();
    let value = trimmed.slice(colon + 1).trim();
    const first = value.charAt(0);
    if (value.length >= 2 && first !== '' && first === value.charAt(value.length - 1) && (first === '"' || first === "'")) {
      value = value.slice(1, -1);
    }
    data[key] = /^-?\d+(\.\d+)?$/.test(value) ? Number(value) : value;
  }
  return { data, body };
}

function validateFrontmatter(data: Record<string, string | number>, slug: string): EducationFrontmatter {
  const errors: string[] = [];
  const title = typeof data.title === 'string' ? data.title.trim() : '';
  if (!title) errors.push('missing or invalid title');

  const order = typeof data.order === 'number' && Number.isFinite(data.order) ? data.order : undefined;
  if (order === undefined) errors.push('missing or invalid order');

  const section = typeof data.section === 'string' && (SECTION_VALUES as readonly string[]).includes(data.section)
    ? (data.section as EducationFrontmatter['section'])
    : undefined;
  if (!section) errors.push('missing or invalid section');

  if (data.sourceNote !== undefined && typeof data.sourceNote !== 'string') errors.push('invalid sourceNote');
  const sourceNote = typeof data.sourceNote === 'string' && data.sourceNote.trim() ? data.sourceNote.trim() : undefined;

  if (errors.length > 0) throw new Error(`Education page ${slug}: ${errors.join('; ')}`);
  const fm: EducationFrontmatter = { title, order: order as number, section: section as EducationFrontmatter['section'] };
  if (sourceNote) fm.sourceNote = sourceNote;
  return fm;
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  out = out.replace(/\[NEEDS SOURCE\]/g, '<span class="source-marker">[NEEDS SOURCE]</span>');
  return out;
}

export function renderMarkdownBody(body: string): string {
  const blocks: string[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let quote: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      blocks.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(`<ul>${listItems.map((li) => `<li>${inline(li)}</li>`).join('')}</ul>`);
      listItems = [];
    }
  };
  const flushQuote = () => {
    if (quote.length > 0) {
      blocks.push(`<blockquote>${inline(quote.join(' '))}</blockquote>`);
      quote = [];
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  for (const line of body.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushAll();
      continue;
    }

    const heading = trimmed.match(/^(#{2,3})\s+(.*)$/);
    if (heading && heading[1] && heading[2] !== undefined) {
      flushAll();
      const level = heading[1].length >= 3 ? 'h3' : 'h2';
      blocks.push(`<${level}>${inline(heading[2])}</${level}>`);
      continue;
    }

    if (trimmed === '>' || trimmed.startsWith('> ')) {
      flushParagraph();
      flushList();
      quote.push(trimmed === '>' ? '' : trimmed.slice(2));
      continue;
    }

    const bullet = trimmed.match(/^[-*]\s+(.*)$/);
    if (bullet && bullet[1] !== undefined) {
      flushParagraph();
      flushQuote();
      listItems.push(bullet[1]);
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(trimmed);
  }
  flushAll();
  return blocks.join('\n');
}

export function listEducationPages(): EducationPage[] {
  const pages = readdirSync(MARKDOWN_DIR)
    .filter((file) => /\.md$/i.test(file))
    .sort()
    .map((file) => {
      const slug = slugFromFilename(file);
      const raw = readFileSync(join(MARKDOWN_DIR, file), 'utf8');
      const { data, body } = parseFrontmatter(raw);
      const frontmatter = validateFrontmatter(data, slug);
      return {
        slug,
        title: frontmatter.title,
        order: frontmatter.order,
        section: frontmatter.section,
        sourceNote: frontmatter.sourceNote,
        body,
        html: renderMarkdownBody(body),
      };
    });
  // Stable: order first; slug tie-break keeps output deterministic.
  pages.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
  return pages;
}

export function getEducationPage(slug: string): EducationPage | undefined {
  return listEducationPages().find((page) => page.slug === slug);
}
