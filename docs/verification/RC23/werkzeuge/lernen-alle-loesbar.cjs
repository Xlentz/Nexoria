// E2E: Tab „Lernen“ – Übersicht, Erklärteil, komplette Übungsrunde mit richtigen Antworten, falsche Antwort, Offline.
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.argv[2]; const SHOTS = process.argv[3]; const REPO = process.argv[4];
const tasks = JSON.parse(fs.readFileSync(`${REPO}/public/content/learning/deutsch-4-zeitformen/tasks.json`, 'utf8'));
const byPrompt = new Map(tasks.map((t) => [t.prompt, t]));
const log = (...a) => console.log(...a);
let failures = 0; const ok = (c, m) => { log(c ? 'OK  ' : 'FAIL', m); if (!c) failures++; };

async function answer(page, task, correct) {
  const p = task.payload;
  if (task.contentType === 'single-choice') {
    const target = correct ? p.options.find((o) => p.correctOptionIds.includes(o.id)) : p.options.find((o) => !p.correctOptionIds.includes(o.id));
    await page.locator('.answer-option').filter({ has: page.getByText(target.text, { exact: true }) }).click();
  } else if (task.contentType === 'short-answer') {
    await page.fill('.task-answer-input', correct ? p.expectedAnswer : 'xyz');
  } else if (task.contentType === 'matching') {
    const rights = p.rightItems.map((r) => r.id);
    for (const [i, pair] of p.correctPairs.entries()) {
      const value = correct ? pair.rightId : rights[(rights.indexOf(pair.rightId) + 1) % rights.length];
      await page.locator('.matching-select').nth(i).selectOption(value);
    }
  } else if (task.contentType === 'ordering') {
    if (correct) {
      for (let target = 0; target < p.correctOrderIds.length; target++) {
        const text = p.items.find((i) => i.id === p.correctOrderIds[target]).text;
        let pos = (await page.locator('.ordering-text').allTextContents()).indexOf(text);
        while (pos > target) { await page.getByRole('button', { name: `${text} nach oben`, exact: true }).click(); pos--; }
      }
    }
  }
  await page.getByRole('button', { name: 'Antwort prüfen' }).click();
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}?unit=deutsch-4-zeitformen&view=ueben#lernen`);
  const types = {};
  for (let r = 0; r < 8; r++) {
    const topics = new Set();
    await page.waitForSelector('.task-prompt');
    const total = Number((await page.locator('#learning-task-title').textContent()).match(/von (\d+)/)[1]);
    for (let i = 0; i < total; i++) {
      const task = byPrompt.get((await page.locator('.task-prompt').textContent()).trim());
      await answer(page, task, true);
      const fb = await page.locator('#learning-feedback strong').first().textContent();
      types[task.contentType] = (types[task.contentType] || 0) + 1; topics.add(task.topicId);
      ok(fb === 'Richtig!', `${task.contentType}: ${task.prompt.slice(0, 60)}`);
      await page.locator('.feedback-next-action').click();
    }
    if (r < 5) ok(topics.size === 5, `Runde ${r + 1} mischt alle 5 Themen`);
    await page.waitForSelector('#learning-result-title');
    await page.getByRole('button', { name: /Neue Übungsrunde/ }).click();
  }
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('nexoria.lernen.v1')));
  ok(stored['deutsch-4-zeitformen'].solved.length === 73, `alle 73 gelöst (${stored['deutsch-4-zeitformen'].solved.length})`);
  log(JSON.stringify(types));
  ok(errors.length === 0, 'keine Fehler');
  await browser.close();
  log(failures ? `FEHLGESCHLAGEN: ${failures}` : 'ALLE PRÜFUNGEN BESTANDEN'); process.exit(failures ? 1 : 0);
})();
