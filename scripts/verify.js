// How to run: docs/sop.md. Decision: docs/adr/0002.
// Release gate over the built site: disclaimer, internal links, banned phrases.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { DISCLAIMER } from '../src/lib/library.js';

// From content-review.md §3. "dose"/"dosing" are left out: the required "not dosing guidance" line uses them.
const BANNED = /education specialist|before publication|\bpotent\b|\bbuzz\b|lab-tested|\bpain\b|\blegal in\b|\b\d+\s?(mg|milligrams?)\b|\btake \d+|\brelief\b|insomnia|anxiety|\btreats\b|relieves|start(ing)? (with )?low|go slow|in measured amounts|strongest|best for|fast-acting|couch-lock|award-winning|legendary|you may legally|only by adults|clinically proven/i;
const dist = 'dist';
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const errors = [];

if (!pages.includes('404.html')) errors.push('404.html is missing');
for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');
  if (!html.includes(DISCLAIMER)) errors.push(`${page}: disclaimer missing`);
  const banned = html.match(BANNED);
  if (banned) errors.push(`${page}: banned phrase "${banned[0]}"`);
  for (const [, url] of html.matchAll(/(?:href|src)="([^"#?]+)/g)) {
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) continue; // external
    let target = join(dist, new URL(url, `http://x/${page}`).pathname);
    if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${page}: broken link ${url}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`verify: ${pages.length} pages ok`);
