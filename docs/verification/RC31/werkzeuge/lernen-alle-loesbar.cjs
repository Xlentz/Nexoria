// Tab „Lernen“: Jede veröffentlichte Übung jeder Lerneinheit lässt sich mit der hinterlegten Lösung lösen;
// die ersten fünf Runden jeder Einheit mischen alle Themen.
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.argv[2]; const SHOTS = process.argv[3]; const REPO = process.argv[4];
const units = JSON.parse(fs.readFileSync(`${REPO}/public/content/learning/units.json`, 'utf8')).units;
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
  for (const unit of units) {
    const tasks = JSON.parse(fs.readFileSync(`${REPO}/public/${unit.tasksPath}`, 'utf8')).filter((t) => t.status === 'published');
    const byPrompt = new Map(tasks.map((t) => [t.prompt, t]));
    const topicCount = new Set(tasks.map((t) => t.topicId)).size;
    log(`== ${unit.id}: ${tasks.length} Übungen, ${topicCount} Themen`);
    await page.goto(`${BASE}?unit=${unit.id}&view=ueben#lernen`);
    const types = {};
    const rounds = Math.ceil(tasks.length / 10);
    for (let r = 0; r < rounds; r++) {
      const topics = new Set();
      await page.waitForSelector('.task-prompt');
      const total = Number((await page.locator('#learning-task-title').textContent()).match(/von (\d+)/)[1]);
      for (let i = 0; i < total; i++) {
        const task = byPrompt.get((await page.locator('.task-prompt').textContent()).trim());
        if (!task) { ok(false, `Aufgabe nicht gefunden: ${await page.locator('.task-prompt').textContent()}`); break; }
        await answer(page, task, true);
        const fb = await page.locator('#learning-feedback strong').first().textContent();
        types[task.contentType] = (types[task.contentType] || 0) + 1; topics.add(task.topicId);
        ok(fb === 'Richtig!', `${task.contentType}: ${task.prompt.slice(0, 60)}`);
        await page.locator('.feedback-next-action').click();
      }
      if (r < 5) ok(topics.size === topicCount, `Runde ${r + 1} mischt alle ${topicCount} Themen`);
      await page.waitForSelector('#learning-result-title');
      await page.getByRole('button', { name: /Neue Übungsrunde/ }).click();
    }
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('nexoria.lernen.v1')));
    ok(stored[unit.id].solved.length === tasks.length, `${unit.id}: alle ${tasks.length} gelöst (${stored[unit.id].solved.length})`);
    log(JSON.stringify(types));
  }
  ok(errors.length === 0, 'keine Fehler');
  await browser.close();
  log(failures ? `FEHLGESCHLAGEN: ${failures}` : 'ALLE PRÜFUNGEN BESTANDEN'); process.exit(failures ? 1 : 0);
})();
