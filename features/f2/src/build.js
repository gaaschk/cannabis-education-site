// Static build entry point for the strain-library browse feature (f2).
// Run from the repo root:   node features/f2/src/build.js
// Or from features/f2:      node src/build.js
//
// Writes a static site to features/f2/dist/:
//   index.html                  link list + pointer to /strains/
//   strains/index.html          browse page (data inlined as window.__STRAINS__)
//   strains/<slug>/index.html   one detail page per entry
//   compare/index.html          compare page, empty-selection state
//   styles.css                  copied from src/styles.css
//
// No accounts, no checkout, no sales. Content is educational, not medical
// advice; every rendered page carries the persistent disclaimer banner.
// Not written here: dist/education/index.html (owned by another feature).
// The build is static; compare selection is a query-time concern, so only the
// empty-selection compare page is emitted.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { loadStrains } from './lib/library.js';
import { renderPage, escapeHtml } from './components/ui.js';
import * as libraryPage from './pages/library.js';
import * as detailPage from './pages/detail.js';
import * as comparePage from './pages/compare.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FEATURE_ROOT = path.resolve(HERE, '..');
const DATA_DIR = path.join(FEATURE_ROOT, 'data', 'strains');
const DIST = path.join(FEATURE_ROOT, 'dist');

async function write(relPath, contents) {
  const target = path.join(DIST, relPath);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, contents, 'utf8');
  console.log('wrote', path.relative(FEATURE_ROOT, target));
}

// Slugs become directory names, so reject anything that could escape dist/.
function assertSafeSlug(slug) {
  if (
    typeof slug !== 'string' ||
    slug.trim() === '' ||
    slug === '.' ||
    slug === '..' ||
    /[\\/]/.test(slug) ||
    slug.includes('..')
  ) {
    throw new Error(`Unsafe or missing strain slug: ${JSON.stringify(slug)}`);
  }
}

function indexPage(strains) {
  const items = strains
    .map(
      (s) =>
        `<li><a href="/strains/${escapeHtml(s.slug)}/">${escapeHtml(s.name || s.slug)}</a></li>`
    )
    .join('');
  const body = [
    '<h1>Strain library</h1>',
    '<p class="lede">Static pages only. Start at the <a href="/strains/">strain library</a> to search and filter.</p>',
    `<p>${strains.length} entries in this build.</p>`,
    `<ul class="index-list">${items}</ul>`,
  ].join('\n');
  return renderPage({ title: 'Strain library', body });
}

async function main() {
  let strains;
  try {
    strains = await loadStrains(DATA_DIR);
  } catch (error) {
    console.error('Failed to load strain data from', DATA_DIR, '-', error.message);
    process.exitCode = 1;
    return;
  }

  if (!Array.isArray(strains) || strains.length === 0) {
    console.error('No strains loaded from', DATA_DIR);
    process.exitCode = 1;
    return;
  }

  strains = strains
    .slice()
    .sort((a, b) => String(a.slug || '').localeCompare(String(b.slug || '')));
  strains.forEach((strain) => assertSafeSlug(strain.slug));

  await write('index.html', indexPage(strains));
  await write('strains/index.html', libraryPage.render(strains, {}));

  for (const strain of strains) {
    await write(
      path.join('strains', strain.slug, 'index.html'),
      detailPage.render(strain)
    );
  }

  // Empty selection: query handling for ?strains= is not part of a static file.
  await write('compare/index.html', comparePage.render(strains, ''));

  const css = await readFile(path.join(HERE, 'styles.css'), 'utf8');
  await write('styles.css', css);

  console.log(
    `Built ${strains.length} strain pages. Skipped education/index.html (not produced by this feature).`
  );
}

main().catch((error) => {
  console.error('Build failed:', error && error.message ? error.message : error);
  process.exitCode = 1;
});
