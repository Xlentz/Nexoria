// Update-Ablauf-Test (RC29). Vorbereitung: zwei Builds erzeugen – A (normal) und B (z. B. mit einer zusätzlichen Zeile im Code) – nach <dir>/A und <dir>/B kopieren,
// <dir>/site/Nexoria = Kopie von A, dann in <dir>/site "python3 -m http.server 4330" starten. Aufruf: node update-ablauf-test.cjs <dir>
const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const S = process.argv[2]; const URL = 'http://localhost:4330/Nexoria/';
const swap = (v) => execSync(`rm -rf ${S}/site/Nexoria && cp -r ${S}/${v} ${S}/site/Nexoria`);
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage();
  await p.goto(URL); await p.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 }).catch(() => {});
  await p.goto(URL + '#profil'); await p.waitForTimeout(800);
  const btn = p.getByRole('button', { name: 'Nach Updates suchen' });
  await btn.click(); await p.waitForTimeout(1500);
  const st1 = await p.locator('.update-status').innerText(); console.log('  Status:', st1);
  ok(/neuesten Stand/i.test(st1), 'Gleiche Version: "aktuell" gemeldet');
  ok(await p.evaluate(() => !window.__nexoriaTestBuild), 'Läuft Build A');
  swap('B');
  await btn.click();
  await p.waitForFunction(() => window.__nexoriaTestBuild === 'B', null, { timeout: 20000 }).then(() => ok(true, 'Nach Klick neu geladen, Build B läuft'), () => ok(false, 'Build B nicht geladen'));
  await p.waitForTimeout(1200);
  const banner = await p.locator('.update-banner').innerText().catch(() => '');
  console.log('  Banner:', banner.replace(/\n/g, ' | ')); ok(/aktualisiert/i.test(banner), 'Hinweis "Nexoria ist aktualisiert" erscheint');
  // automatische Erkennung: zurück auf A tauschen, Seite wieder sichtbar machen
  swap('A'); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(65000); await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); await p.waitForTimeout(2500);
  const b2 = await p.locator('.update-banner').innerText().catch(() => ''); console.log('  Banner auto:', b2.replace(/\n/g, ' | '));
  ok(/Neue Version verfügbar/.test(b2), 'Automatische Suche zeigt "Neue Version verfügbar"');
  // offline
  await ctx.setOffline(true); await p.goto(URL + '#profil').catch(() => {}); await p.waitForTimeout(1000);
  await p.getByRole('button', { name: 'Nach Updates suchen' }).click(); await p.waitForTimeout(1500);
  const st3 = await p.locator('.update-status').innerText(); console.log('  Offline:', st3); ok(/offline|Internet|Verbindung/i.test(st3), 'Offline-Meldung');
  ok(await p.evaluate(() => window.__nexoriaTestBuild === 'B'), 'Offline startet die App weiter (Build B aus dem Speicher)');
  await b.close();
})();
