const { chromium, devices } = require('playwright'); const fs = require('fs');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); const BASE = process.argv[2];
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const theme of ['dark', 'light']) for (const [label, opts] of [['desktop', { viewport: { width: 1280, height: 900 } }], ['mobile', (({ defaultBrowserType, ...d }) => d)(devices['iPhone 13'])]]) {
    const ctx = await b.newContext({ ...opts, serviceWorkers: 'block' }); const p = await ctx.newPage();
    await p.goto(BASE + '#start'); await p.evaluate((t) => localStorage.setItem('nexoria.profile.v1', JSON.stringify({ theme: t })), theme);
    const pages = ['#start', '#wissen', '#denken', '#lernen', '#profil', 'world', 'thinking'];
    for (const h of pages) {
      if (h === 'world') { await p.goto(BASE + '#wissen'); await p.waitForSelector('button.knowledge-open:not([disabled])'); await p.locator('button.knowledge-open').first().click(); await p.waitForSelector('#pilot-task-title'); }
      else if (h === 'thinking') { await p.goto(BASE + '#denken'); await p.locator('.thinking-category-card').first().click(); await p.getByRole('button', { name: 'Denkbereich starten' }).click(); await p.waitForTimeout(500); }
      else { await p.goto(BASE + h); await p.reload(); await p.waitForTimeout(900); }
      await p.addScriptTag({ content: axeSrc });
      const r = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, ex: v.nodes[0].target.join(' '), msg: v.nodes[0].failureSummary.slice(0, 160) })));
      if (r.length) res[`${theme}/${label}/${h}`] = r;
    }
    await ctx.close();
  }
  console.log(JSON.stringify(res, null, 1)); await b.close();
})();
