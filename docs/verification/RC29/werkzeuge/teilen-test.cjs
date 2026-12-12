// RC29: Link zur App teilen. Aufruf: node teilen-test.cjs <BASE> <SHOTS>
// Fall 1: Gerät mit Teilen-Menü (navigator.share simuliert, wie auf iPhone/Android).
// Fall 2: ohne Teilen-Menü – Link wird in die Zwischenablage kopiert.
const { chromium, devices } = require('playwright');
const [BASE, SHOTS] = process.argv.slice(2);
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(); const { defaultBrowserType, ...iphone } = devices['iPhone 13'];
  const expected = new URL(BASE).origin + '/';
  // Fall 1
  let ctx = await b.newContext({ ...iphone, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { window.__shared = []; navigator.share = async (data) => { window.__shared.push(data); }; });
  let p = await ctx.newPage();
  await p.goto(BASE + '?bereich=thinking.spatial#profil'); await p.waitForSelector('#share-heading');
  ok(await p.inputValue('.share-url') === expected, `Profil zeigt Link ${await p.inputValue('.share-url')} (ohne Parameter und Unterseite)`);
  await p.locator('#share-heading').scrollIntoViewIfNeeded(); await p.screenshot({ path: `${SHOTS}/teilen-profil.png` });
  await p.getByRole('button', { name: 'Link teilen' }).click(); await p.waitForTimeout(200);
  const shared = await p.evaluate(() => window.__shared);
  ok(shared.length === 1 && shared[0].url === expected && shared[0].title === 'Nexoria' && /ohne Anmeldung/.test(shared[0].text), 'Teilen-Menü erhält Titel, Text und Link');
  ok(/Danke fürs Teilen/.test(await p.locator('.share-status').first().innerText()), 'Rückmeldung nach dem Teilen');
  await p.goto(BASE + '#start'); await p.getByRole('button', { name: 'Nexoria teilen' }).click(); await p.waitForTimeout(200);
  ok((await p.evaluate(() => window.__shared.length)) === 1, 'Startseite: „Nexoria teilen“ öffnet das Teilen-Menü');
  await ctx.close();
  // Fall 2
  ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
  await ctx.addInitScript(() => { delete Navigator.prototype.share; });
  p = await ctx.newPage();
  await p.goto(BASE + '#profil'); await p.waitForSelector('#share-heading');
  ok(await p.getByRole('button', { name: 'Link teilen' }).count() === 0, 'Ohne Teilen-Menü nur „Link kopieren“');
  await p.getByRole('button', { name: 'Link kopieren' }).click(); await p.waitForTimeout(200);
  ok(await p.evaluate(() => navigator.clipboard.readText()) === expected, 'Link in der Zwischenablage');
  ok(/Link kopiert/.test(await p.locator('.share-status').first().innerText()), 'Rückmeldung „Link kopiert“');
  await ctx.close(); await b.close();
})();
