// RC29: axe auf Denkraum-Übersicht und Bereichsseite mit gespeichertem Fortschritt (hell/dunkel). Aufruf: node … <BASE>
const { chromium } = require('playwright'); const fs = require('fs');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); const BASE = process.argv[2];
(async () => { const b = await chromium.launch(); const out = {};
  for (const theme of ['dark', 'light']) {
    const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    await p.goto(BASE + '#start');
    await p.evaluate((t) => { localStorage.setItem('nexoria.profile.v1', JSON.stringify({ theme: t }));
      localStorage.setItem('nexoria.denken.v1', JSON.stringify({ 'thinking.logic-reasoning': { nextTaskId: null, answered: 3, score: 2, total: 30, updatedAt: new Date().toISOString() } })); }, theme);
    for (const h of ['#denken', '?bereich=thinking.logic-reasoning#denken']) {
      await p.goto(BASE + h); await p.reload(); await p.waitForTimeout(900);
      await p.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
      await p.addScriptTag({ content: axeSrc });
      const r = await p.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } }));
      if (r.violations.length) out[`${theme} ${h}`] = r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
    } }
  console.log(JSON.stringify(out)); await b.close(); })();
