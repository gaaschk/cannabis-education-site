// Browser checks over the built dist/. Needs Chrome; set CHROME to its path if not on macOS.
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, existsSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let server, chrome, ws, profile, base, send;

before(async () => {
  assert.ok(existsSync('dist/index.html'), 'run astro build first');
  server = createServer((req, res) => {
    let file = join('dist', normalize(new URL(req.url, 'http://x').pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  profile = mkdtempSync(join(tmpdir(), 'chrome-'));
  chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  let page;
  for (let i = 0; i < 100 && !page; i++) {
    await sleep(100);
    try {
      const port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0];
      page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
    } catch { /* not up yet */ }
  }
  assert.ok(page, 'Chrome did not start');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const waiting = new Map();
  ws.onmessage = ({ data }) => { const m = JSON.parse(data); waiting.get(m.id)?.(m.result); };
  send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
});

after(async () => {
  ws?.close();
  server?.close();
  if (chrome) { const gone = new Promise((r) => chrome.once('exit', r)); chrome.kill(); await gone; }
  // Chrome's child processes can still be writing here; a leftover temp dir must not fail the run.
  try { if (profile) rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch {}
});

async function columns(width) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `${base}/strains/` });
  await sleep(500);
  const { result } = await send('Runtime.evaluate', {
    returnByValue: true,
    expression: `new Set([...document.querySelectorAll('article[data-slug]')].map((e) => e.offsetLeft)).size`,
  });
  return result.value;
}

for (const [width, expected] of [[639, 1], [640, 2], [1023, 2], [1024, 3]]) {
  test(`R2: library shows ${expected} column(s) at ${width}px`, async () => assert.equal(await columns(width), expected));
}
