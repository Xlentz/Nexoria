const { chromium, devices } = require('playwright'); const fs = require('fs');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); const BASE = process.argv[2];
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const theme of ['dark', 'light']) for (const [label, opts] of [['desktop', { viewport: { width: 1280, height: 900 } }], ['mobile', (({ defaultBrowserType, ...d }) => d)(devices['iPhone 13'])]]) {
    const ctx = await b.newContext({ ...opts, serviceWorkers: 'block' }); const p = await ctx.newPage();
    await p.goto(BASE + '#start'); await p.evaluate((t) => localStorage.setItem('nexoria.profile.v1', JSON.stringify({ theme: t })), theme);
    const pages = ['#start', '#wissen', '#denken', '#lernen', '#profil', 'world', 'thinking', 'subject', 'unit-lessons', 'unit-practice', 'unit-feedback', 'faelle-lessons', 'satzglieder-practice'];
    for (const h of pages) {
      if (h === 'world') { await p.goto(BASE + '#wissen'); await p.waitForSelector('button.knowledge-open:not([disabled])'); await p.locator('button.knowledge-open').first().click(); await p.waitForSelector('#pilot-task-title'); }
      else if (h === 'thinking') { await p.goto(BASE + '#denken'); await p.locator('.thinking-category-card').first().click(); await p.getByRole('button', { name: 'Denkbereich starten' }).click(); await p.waitForTimeout(500); }
      else if (h === 'faelle-lessons') { await p.goto(BASE + '?unit=deutsch-4-faelle#lernen'); await p.waitForSelector('.learning-lesson'); }
      else if (h === 'satzglieder-practice') { await p.goto(BASE + '?unit=deutsch-4-satzglieder&view=ueben#lernen'); await p.waitForSelector('.task-prompt'); }
      else if (h === 'subject') { await p.goto(BASE + '?fach=deutsch#lernen'); await p.waitForSelector('#learning-subject-title'); }
      else if (h === 'unit-lessons') { await p.goto(BASE + '?unit=deutsch-4-zeitformen#lernen'); await p.waitForSelector('.learning-lesson'); }
      else if (h === 'unit-practice') { await p.goto(BASE + '?unit=deutsch-4-zeitformen&view=ueben#lernen'); await p.waitForSelector('.task-prompt'); await p.getByRole('button', { name: 'Hinweis 1 anzeigen' }).click(); }
      else if (h === 'unit-feedback') { await p.goto(BASE + '?unit=deutsch-4-zeitformen&view=ueben#lernen'); await p.waitForSelector('.task-prompt'); if (await p.locator('.task-answer-input').count()) await p.fill('.task-answer-input', 'x'); else if (await p.locator('.answer-option').count()) await p.locator('.answer-option').first().click(); else if (await p.locator('.matching-select').count()) { for (const s of await p.locator('.matching-select').all()) await s.selectOption({ index: 1 }); } await p.getByRole('button', { name: 'Antwort prüfen' }).click(); await p.waitForSelector('#learning-feedback'); }
      else { await p.goto(BASE + h); await p.reload(); await p.waitForTimeout(900); }
      await p.addScriptTag({ content: axeSrc });
      // Erst messen, wenn Einblend-Animationen fertig sind (sonst wird eine Zwischenfarbe gemessen).
      await p.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
      const r = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes[0].target.join(' '), msg: v.nodes[0].failureSummary.slice(0, 160) })));
      if (r.length) res[`${theme}/${label}/${h}`] = r;
    }
    await ctx.close();
  }
  console.log(JSON.stringify(res, null, 1)); await b.close();
})();
