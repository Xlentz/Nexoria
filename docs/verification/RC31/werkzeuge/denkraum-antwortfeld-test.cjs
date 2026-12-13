const { chromium, devices } = require('playwright'); const fs = require('fs');
const [BASE, OUT] = process.argv.slice(2);
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch(); const { defaultBrowserType, ...iphone } = devices['iPhone 13'];
  const ctx = await b.newContext({ ...iphone, deviceScaleFactor: 2 }); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const tasks = JSON.parse(fs.readFileSync('public/content/logic/logic-reasoning/tasks.json', 'utf8'));
  await p.goto(BASE + '#denken'); await p.locator('.thinking-category-card').first().click();
  await p.getByRole('button', { name: 'Denkbereich starten' }).click(); await p.waitForTimeout(500);
  let sawInput = false, sawL10 = false;
  for (let i = 0; i < 30; i++) {
    const title = (await p.locator('h2, h3').filter({ hasText: /^L\d+ –/ }).first().innerText()).trim();
    const t = tasks.find(x => x.title === title);
    if (await p.locator('.task-answer-input').count()) {
      if (!sawInput) { sawInput = true;
        const label = await p.locator('label.task-input-label').innerText(); const ph = await p.locator('.task-answer-input').getAttribute('placeholder');
        ok(label.trim() === 'Deine Antwort' && ph === 'Antwort eingeben …', `Antwortfeld: Beschriftung „${label.trim()}“, Platzhalter „${ph}“`);
        const bg = await p.locator('.task-answer-input').evaluate(e => getComputedStyle(e).backgroundColor); ok(bg !== 'rgb(0, 0, 0)', `Antwortfeld im App-Stil (Hintergrund ${bg})`);
        await p.screenshot({ path: `${OUT}/denken-antwortfeld.png` }); }
      await p.fill('.task-answer-input', t.payload.expectedAnswer);
    } else {
      if (title.startsWith('L10')) { sawL10 = true; ok(await p.locator('.answer-option').count() === 3, 'L10 ist Auswahlaufgabe mit 3 Antworten'); }
      const correct = t.payload.correctOptionIds[0]; const text = t.payload.options.find(o => o.id === correct).text;
      await p.locator('.answer-option', { hasText: text }).first().click();
    }
    await p.getByRole('button', { name: 'Antwort prüfen' }).click(); await p.waitForTimeout(250);
    const fb = await p.locator('.feedback, [class*=feedback]').first().innerText().catch(() => '');
    if (!/Richtig/i.test(fb)) ok(false, `${title}: nicht als richtig gewertet`);
    if (title.startsWith('L10')) await p.screenshot({ path: `${OUT}/denken-l10.png` });
    const next = p.getByRole('button', { name: /Nächste Aufgabe|Auswertung|Ergebnis/ }); if (!(await next.count())) break; await next.first().click(); await p.waitForTimeout(250);
    if (!(await p.getByRole('button', { name: 'Antwort prüfen' }).count())) break;
  }
  ok(sawInput && sawL10, 'Eintipp- und L10-Aufgabe gesehen'); ok(errs.length === 0, 'keine Fehler ' + errs.join(';'));
  await b.close(); })();
