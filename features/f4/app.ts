/**
 * Entry point for the static compare-view site (features/f4).
 *
 * Creates the express app, registers GET /compare, serves static files,
 * and applies the educational-disclaimer middleware to every response.
 *
 * Run from features/f4:   npx tsx app.ts
 * Env:                    PORT (default 3000)
 */
import path from 'node:path';
import express from 'express';
import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { compareHandler } from './pages/ComparePage';

const DISCLAIMER = 'This content is educational and is not medical advice.';
const root = process.cwd();

export function createApp() {
  const app = express();

  // Disclaimer middleware: every response carries the educational caveat.
  // The visible banner is rendered per page by DisclaimerBanner.
  app.use((_req, res, next) => {
    res.setHeader('X-Disclaimer', DISCLAIMER);
    next();
  });

  // Static assets: ./public (site assets) and ./styles (feature stylesheet).
  app.use(express.static(path.join(root, 'public')));
  app.use('/styles', express.static(path.join(root, 'styles')));

  // Compare view route. Renders through the feature's own ComparePage handler.
  app.get('/compare', (req, res) => {
    const ids = typeof req.query.ids === 'string' ? req.query.ids : undefined;
    const body = renderToString(compareHandler({ query: { ids } }) as ReactElement);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.send(`<!DOCTYPE html>
<html lang='en'>
  <head>
    <meta charset='utf-8' />
    <meta name='viewport' content='width=device-width, initial-scale=1' />
    <title>Compare strains</title>
    <link rel='stylesheet' href='/styles/compare.css' />
  </head>
  <body>
    <main class='compare-page'>
      ${body}
    </main>
  </body>
</html>`);
  });

  app.use((_req, res) => {
    res.status(404).send('Not found');
  });

  return app;
}

// Listen only when run directly, not when imported.
const isMain = Boolean(process.argv[1]) && path.resolve(process.argv[1] as string).endsWith(path.sep + 'app.ts');
if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => {
    console.log('Compare view: http://localhost:' + port + '/compare/?ids=a,b,c');
  });
}
