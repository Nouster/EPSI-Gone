// Tests d'accessibilité automatiques (axe-core) sur toutes les pages du site construit.
// Chaque page est testée dans les thèmes clair, sombre et contraste élevé,
// plus un parcours de quiz (réponse validée). Toute violation fait échouer la CI.
//
// Usage : npm run build && npm run test:a11y
// Variable facultative CHROME_PATH : navigateur Chromium à utiliser.
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = (process.env.SITE_BASE ?? '/EPSI-Gone').replace(/\/$/, '');
const THEMES = ['light', 'dark', 'contrast'];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
// Règles « bonnes pratiques » non pertinentes ici
const DISABLED = ['region'];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
};

async function listPages(dir, rel = '') {
  const out = [];
  for (const name of await readdir(dir)) {
    if (name === 'pagefind' || name === '_astro') continue;
    const full = join(dir, name);
    if ((await stat(full)).isDirectory()) out.push(...(await listPages(full, `${rel}${name}/`)));
    else if (name === 'index.html') out.push(`/${rel}`);
  }
  return out;
}

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!path.startsWith(BASE)) {
    res.writeHead(404).end();
    return;
  }
  path = path.slice(BASE.length) || '/';
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(DIST, path));
    res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((r) => server.listen(0, r));
const origin = `http://127.0.0.1:${server.address().port}${BASE}`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const pages = await listPages(DIST);
let failures = 0;

async function check(label, setup, viewport = { width: 1280, height: 900 }) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  await setup(page);
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).disableRules(DISABLED).analyze();
  if (violations.length) {
    failures += violations.length;
    console.error(`\n✗ ${label}`);
    for (const v of violations) {
      console.error(`  [${v.impact}] ${v.id} : ${v.help}`);
      for (const n of v.nodes.slice(0, 3)) console.error(`      ${n.target.join(' ')}\n      ${n.failureSummary?.split('\n').slice(1, 2).join('')}`);
    }
  }
  await ctx.close();
}

for (const theme of THEMES) {
  for (const p of pages) {
    await check(`${p} (thème ${theme})`, async (page) => {
      await page.addInitScript((t) => localStorage.setItem('epsi-gone:prefs', JSON.stringify({ theme: t })), theme);
      await page.goto(origin + p, { waitUntil: 'networkidle' });
    });
  }
}

// Affichage mobile (390 px), thème clair
for (const p of pages) {
  await check(`${p} (mobile)`, async (page) => {
    await page.goto(origin + p, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 1) {
      failures++;
      console.error(`\n✗ ${p} (mobile) : la page déborde horizontalement de ${overflow} px`);
    }
  }, { width: 390, height: 800 });
}

// Parcours interactifs : panneau d'affichage ouvert, quiz corrigé
const fiche = pages.find((p) => p.startsWith('/fiches/'));
for (const theme of THEMES) {
  await check(`panneau Affichage ouvert (thème ${theme})`, async (page) => {
    await page.addInitScript((t) => localStorage.setItem('epsi-gone:prefs', JSON.stringify({ theme: t })), theme);
    await page.goto(origin + '/', { waitUntil: 'networkidle' });
    await page.click('header [data-open-settings]');
  });
  if (fiche) {
    await check(`${fiche} quiz corrigé (thème ${theme})`, async (page) => {
      await page.addInitScript((t) => localStorage.setItem('epsi-gone:prefs', JSON.stringify({ theme: t })), theme);
      await page.goto(origin + fiche, { waitUntil: 'networkidle' });
      await page.locator('.q:not([hidden]) .choice').nth(1).click();
      await page.click('[data-validate]');
    });
  }
}

await browser.close();
server.close();
const total = pages.length * (THEMES.length + 1) + THEMES.length * 2;
if (failures) {
  console.error(`\n${failures} problème(s) d'accessibilité détecté(s) sur ${total} vérifications.`);
  process.exit(1);
}
console.log(`✓ Accessibilité : aucune violation axe-core sur ${total} vérifications (${pages.length} pages × ${THEMES.length} thèmes, mobile, parcours).`);
