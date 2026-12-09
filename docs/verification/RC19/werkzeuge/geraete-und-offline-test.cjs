const { chromium, devices } = require('playwright');
const BASE = process.argv[2]; const SHOT = process.argv[3];
async function answerKnowledge(page) {
  await page.goto(BASE + '#wissen'); await page.waitForSelector('button.knowledge-open:not([disabled])', { timeout: 15000 });
  await page.locator('button.knowledge-open').first().tap(); await page.waitForSelector('#pilot-task-title', { timeout: 15000 });
  if (await page.locator('.answer-option').count()) await page.locator('.answer-option').first().tap();
  else if (await page.locator('.task-answer-input').count()) await page.locator('.task-answer-input').fill('test');
  const check = page.getByRole('button', { name: 'Antwort prüfen' });
  if (await check.count() && await check.isEnabled()) { await check.tap(); await page.waitForSelector('.answer-feedback', { timeout: 5000 }); return 'feedback'; }
  return 'task-type-without-direct-answer';
}
(async () => {
  const browser = await chromium.launch(); const out = {};
  for (const name of ['iPhone 13', 'iPhone SE', 'iPad (gen 7)', 'iPad (gen 7) landscape']) {
    const { defaultBrowserType, ...dev } = devices[name];
    const ctx = await browser.newContext({ ...dev, serviceWorkers: 'block' }); const page = await ctx.newPage();
    const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const r = {};
    for (const hash of ['#start', '#wissen', '#denken', '#lernen', '#profil']) {
      await page.goto(BASE + hash); await page.waitForTimeout(700);
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
      if (sw > iw + 1) (r.overflow ||= []).push(`${hash}: ${sw}>${iw}`);
    }
    // touch targets in bottom navigation
    r.smallNavTargets = await page.evaluate(() => [...document.querySelectorAll('nav button, nav a')].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && (b.width < 44 || b.height < 44); }).length);
    r.knowledge = await answerKnowledge(page);
    await page.goto(BASE + '#denken'); await page.locator('.thinking-category-card').first().tap();
    await page.getByRole('button', { name: 'Denkbereich starten' }).tap();
    r.thinkingStarted = await page.getByRole('button', { name: 'Runde beenden' }).count() === 1;
    await page.screenshot({ path: `${SHOT}-${name.replace(/\W+/g, '_')}.png` });
    r.errors = errors; out[name] = r; await ctx.close();
  }
  { // offline: install service worker, cache a world, then go offline
    const ctx = await browser.newContext({ ...(({ defaultBrowserType, ...d }) => d)(devices['iPhone 13']) }); const page = await ctx.newPage();
    await page.goto(BASE + '#start');
    out.swReady = await page.evaluate(async () => { const reg = await navigator.serviceWorker.ready; return !!reg.active; });
    await page.reload(); await page.waitForTimeout(800);
    out.swControlling = await page.evaluate(() => !!navigator.serviceWorker.controller);
    await answerKnowledge(page);
    await ctx.setOffline(true);
    await page.goto(BASE + '#start'); await page.waitForTimeout(800);
    out.offlineShell = await page.locator('.app-shell').count() === 1;
    out.offlineKnowledge = await answerKnowledge(page).catch((e) => 'FAIL ' + e.message.split('\n')[0]);
    // a world that was never opened online
    await page.goto(BASE + '#wissen'); await page.waitForSelector('button.knowledge-open', { timeout: 10000 });
    await page.locator('button.knowledge-open').nth(3).tap(); await page.waitForTimeout(2000);
    out.offlineUnvisitedWorld = (await page.locator('#pilot-task-title').count()) ? 'loaded' : (await page.locator('main').innerText()).replace(/\s+/g, ' ').slice(0, 160);
    await ctx.close();
  }
  console.log(JSON.stringify(out, null, 1)); await browser.close();
})();
