// Prüft, dass die Home-Bildschirm-App auf die Startseite zeigt (RC20-Befund: 404 nach Start vom Home-Bildschirm).
// Aufruf: node pwa-manifest-test.cjs http://localhost:4173/   (nach npm run build && npm run preview)
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage();
  await page.goto(process.argv[2]);
  const pageUrl = new URL(page.url()); pageUrl.hash = ''; pageUrl.search = '';
  const href = await page.getAttribute('link[rel="manifest"]', 'href');
  const manifestUrl = new URL(href, pageUrl);
  const manifest = await (await page.request.get(manifestUrl.href)).json();
  const startUrl = new URL(manifest.start_url, manifestUrl); const scope = new URL(manifest.scope, manifestUrl);
  const start = await page.request.get(startUrl.href);
  const icons = await Promise.all(manifest.icons.map(async (i) => [i.src, (await page.request.get(new URL(i.src, manifestUrl).href)).status()]));
  const result = { manifest: manifestUrl.pathname, start_url: startUrl.pathname, scope: scope.pathname, startStatus: start.status(), icons,
    ok: startUrl.pathname === pageUrl.pathname && scope.pathname === pageUrl.pathname && start.status() === 200 && icons.every(([, s]) => s === 200) };
  console.log(JSON.stringify(result, null, 1)); await browser.close(); process.exit(result.ok ? 0 : 1);
})();
