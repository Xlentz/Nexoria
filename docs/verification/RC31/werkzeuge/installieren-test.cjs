// RC31: Kurzanleitung „Auf den Home-Bildschirm“. Aufruf: node installieren-test.cjs <BASE> <SHOTS>
// Fall 1: iPhone (Safari) · Fall 2: Android mit Installationsangebot des Browsers (beforeinstallprompt simuliert)
// Fall 3: Computer ohne Angebot · Fall 4: App läuft bereits vom Home-Bildschirm (display-mode: standalone)
const { chromium, devices } = require('playwright');
const [BASE, SHOTS] = process.argv.slice(2);
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(); const strip = ({ defaultBrowserType, ...d }) => d;
  const errors = [];
  const open = async (opts, init) => { const ctx = await b.newContext(opts); if (init) await ctx.addInitScript(init); const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(String(e))); return { ctx, p }; };

  // Fall 1 – iPhone
  let { ctx, p } = await open({ ...strip(devices['iPhone 13']), deviceScaleFactor: 2 });
  await p.goto(BASE + '#profil'); await p.waitForSelector('#install-heading');
  const ios = await p.locator('.install-panel').innerText();
  ok(/So geht es · iPhone und iPad/.test(ios), 'iPhone: Anleitung für iPhone und iPad zuerst');
  ok(/Safari/.test(ios) && /Teilen-Symbol/.test(ios) && /Zum Home-Bildschirm/.test(ios) && /Hinzufügen/.test(ios), 'iPhone: Schritte Safari → Teilen → Zum Home-Bildschirm → Hinzufügen');
  ok(await p.getByRole('button', { name: 'Jetzt installieren' }).count() === 0, 'iPhone: kein Installieren-Knopf (Safari bietet keinen)');
  ok(/eigenen Speicher/.test(ios), 'Hinweis auf getrennten Speicher der Home-Bildschirm-App');
  const other = p.locator('.install-other');
  ok(!(await other.locator('ol').first().isVisible()), 'Andere Geräte zunächst eingeklappt');
  await other.locator('summary').click();
  ok(await other.locator('ol').count() === 2 && /Android/.test(await other.innerText()) && /Computer/.test(await other.innerText()), 'Aufgeklappt: Android und Computer');
  await other.locator('summary').click();
  await p.locator('#install-heading').scrollIntoViewIfNeeded(); await p.screenshot({ path: `${SHOTS}/installieren-profil-iphone.png` });
  await p.goto(BASE + '#start'); await p.waitForSelector('.install-hint');
  const hintBtn = p.getByRole('button', { name: 'Als App auf den Home-Bildschirm' });
  ok(await hintBtn.getAttribute('aria-expanded') === 'false' && !(await p.locator('#install-hint-body').isVisible()), 'Startseite: Hinweis eingeklappt');
  await hintBtn.click();
  ok(await hintBtn.getAttribute('aria-expanded') === 'true' && /Zum Home-Bildschirm/.test(await p.locator('#install-hint-body').innerText()), 'Startseite: aufgeklappt mit iPhone-Schritten');
  await p.locator('.install-hint').scrollIntoViewIfNeeded(); await p.screenshot({ path: `${SHOTS}/installieren-start-iphone.png` });
  await ctx.close();

  // Fall 2 – Android mit Installationsangebot
  ({ ctx, p } = await open({ ...strip(devices['Pixel 7']) }, () => {
    window.__prompted = 0;
    window.addEventListener('load', () => setTimeout(() => {
      const e = new Event('beforeinstallprompt', { cancelable: true });
      e.prompt = async () => { window.__prompted += 1; };
      e.userChoice = Promise.resolve({ outcome: 'accepted' });
      window.dispatchEvent(e);
    }, 300));
  }));
  await p.goto(BASE + '#profil'); await p.waitForSelector('#install-heading');
  await p.getByRole('button', { name: 'Jetzt installieren' }).first().waitFor({ timeout: 5000 }).catch(() => {});
  const and = await p.locator('.install-panel').innerText();
  ok(/Oder von Hand · Android/.test(and) && /drei Punkte/.test(and), 'Android: Anleitung für Android, dazu Knopf');
  await p.locator('.install-panel').getByRole('button', { name: 'Jetzt installieren' }).click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => window.__prompted) === 1, 'Android: „Jetzt installieren“ öffnet das Installationsfenster des Browsers');
  ok(/wird installiert/.test(await p.locator('.install-panel .share-status').innerText()), 'Android: Rückmeldung nach Bestätigung');
  ok(await p.getByRole('button', { name: 'Jetzt installieren' }).count() === 0, 'Android: Angebot nur einmal nutzbar, Knopf verschwindet');
  await ctx.close();

  // Fall 3 – Computer ohne Angebot
  ({ ctx, p } = await open({ viewport: { width: 1280, height: 900 } }));
  await p.goto(BASE + '#profil'); await p.waitForSelector('#install-heading');
  ok(/So geht es · Computer/.test(await p.locator('.install-panel').innerText()), 'Computer: Anleitung für Chrome/Edge');
  await ctx.close();

  // Fall 4 – läuft bereits installiert
  ({ ctx, p } = await open({ ...strip(devices['iPhone 13']) }, () => { Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true }); }));
  await p.goto(BASE + '#profil'); await p.waitForSelector('#install-heading');
  ok(/bereits als App/.test(await p.locator('.install-panel').innerText()), 'Installiert: Profil meldet „bereits als App“');
  await p.goto(BASE + '#start'); await p.waitForTimeout(600);
  ok(await p.locator('.install-hint').count() === 0, 'Installiert: kein Hinweis auf der Startseite');
  await ctx.close();

  ok(errors.length === 0, 'Keine Skriptfehler ' + errors.join(' | '));
  await b.close();
})();
