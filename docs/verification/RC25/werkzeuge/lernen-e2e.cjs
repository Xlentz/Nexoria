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
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`${BASE}#lernen`); await page.waitForSelector('text=Wähle ein Fach');
  ok(await page.locator('#open-subject-deutsch').count() === 1, 'Fächerübersicht zeigt Deutsch');
  ok(await page.locator('text=3 Lerneinheiten').count() === 1, 'Fachkarte zeigt Zahl der Lerneinheiten (3)');
  ok(await page.locator('text=203 Übungen').count() === 1, 'Fachkarte zählt Übungen aller Deutsch-Einheiten (203)');
  await page.screenshot({ path: `${SHOTS}/00-faecher.png`, fullPage: true });
  await page.getByRole('button', { name: /Fach öffnen/ }).click(); await page.waitForSelector('text=Zeitformen des Verbs');
  ok(page.url().includes('fach=deutsch'), 'URL enthält Fach');
  ok(await page.evaluate(() => document.activeElement?.id) === 'learning-subject-title', 'Fokus auf Fachüberschrift');
  ok(await page.locator('text=Klasse 4').count() >= 1, 'Einheiten nach Klasse gruppiert');
  ok(await page.locator('text=73 Übungen').count() === 1, 'Fachseite zeigt 73 Übungen (Zeitformen)');
  ok(await page.locator('text=64 Übungen').count() === 1, 'Fachseite zeigt 64 Übungen (Die vier Fälle)');
  ok(await page.locator('text=66 Übungen').count() === 1, 'Fachseite zeigt 66 Übungen (Satzglieder)');
  ok(await page.locator('.learning-unit-title').count() === 3, 'Fachseite listet 3 Lerneinheiten');
  ok((await page.locator('h3').allTextContents()).filter((t) => t === 'Klasse 4').length === 1, 'alle drei unter einer Überschrift „Klasse 4“');
  await page.screenshot({ path: `${SHOTS}/01-uebersicht.png`, fullPage: true });
  await page.locator('#open-unit-deutsch-4-zeitformen').click();
  await page.waitForSelector('text=Präteritum (Vergangenheit)');
  ok(await page.locator('.learning-lesson').count() === 7, '7 Lernkarten sichtbar');
  ok(page.url().includes('unit=deutsch-4-zeitformen'), 'URL enthält Einheit');
  await page.screenshot({ path: `${SHOTS}/02-erklaerung.png`, fullPage: true });
  await page.getByRole('button', { name: 'Jetzt üben' }).click();
  await page.waitForSelector('#learning-task-title');
  ok(await page.evaluate(() => document.activeElement?.id) === 'learning-task-title', 'Fokus auf Aufgabentitel');
  ok(await page.locator('.feedback-objective').count() === 0, 'Lernziel vor der Antwort verborgen');
  const seen = new Set(); const roundTopics = new Set();
  for (let i = 0; i < 10; i++) {
    const prompt = (await page.locator('.task-prompt').textContent()).trim();
    const task = byPrompt.get(prompt); ok(Boolean(task), `Aufgabe ${i + 1} gefunden: ${prompt.slice(0, 50)}`);
    seen.add(task.id); roundTopics.add(task.topicId);
    const correct = i !== 3; // Aufgabe 4 absichtlich falsch
    if (i === 0) await page.screenshot({ path: `${SHOTS}/03-aufgabe.png`, fullPage: true });
    await answer(page, task, correct);
    const fb = await page.locator('#learning-feedback strong').first().textContent();
    ok(correct ? fb === 'Richtig!' : fb === 'Noch nicht richtig.', `Rückmeldung ${task.contentType}: ${fb}`);
    ok(await page.evaluate(() => document.activeElement?.id) === 'learning-feedback', 'Fokus auf Rückmeldung');
    if (i === 3) await page.screenshot({ path: `${SHOTS}/04-falsch.png`, fullPage: true });
    await page.locator('.feedback-next-action').click();
  }
  ok(roundTopics.size === 5, `Runde mischt alle 5 Themen (${[...roundTopics].map((t) => t.split('.').pop()).join(', ')})`);
  await page.waitForSelector('#learning-result-title');
  ok((await page.locator('.pilot-score').textContent()).startsWith('9'), 'Ergebnis 9 von 10');
  await page.screenshot({ path: `${SHOTS}/05-ergebnis.png`, fullPage: true });
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('nexoria.lernen.v1')));
  ok(stored['deutsch-4-zeitformen'].solved.length === 9, 'Lernstand gespeichert (9 gelöst)');
  await page.getByRole('button', { name: /Falsche Aufgaben wiederholen \(1\)/ }).click();
  ok(await page.locator('text=Aufgabe 1 von 1').count() === 1, 'Wiederholungsrunde mit 1 Aufgabe');
  // Neue Runde bevorzugt ungelöste Aufgaben
  await page.goto(`${BASE}?unit=deutsch-4-zeitformen&view=ueben#lernen`); await page.waitForSelector('.task-prompt');
  const firstNew = byPrompt.get((await page.locator('.task-prompt').textContent()).trim());
  ok(!stored['deutsch-4-zeitformen'].solved.includes(firstNew.id), 'Neue Runde beginnt mit ungelöster Aufgabe');
  // Zurück-Navigation
  await page.goBack(); await page.waitForTimeout(300);
  ok(await page.locator('text=Zeitformen des Verbs').count() >= 1, 'Browser-Zurück funktioniert');
  // Zurück-Knöpfe: Einheit → Fach → Fächer
  await page.goto(`${BASE}?unit=deutsch-4-zeitformen#lernen`); await page.waitForSelector('.learning-lesson');
  await page.getByRole('button', { name: 'Zurück zu Deutsch' }).click(); await page.waitForSelector('#learning-subject-title');
  ok(await page.evaluate(() => document.activeElement?.id) === 'open-unit-deutsch-4-zeitformen', 'Zurück zum Fach: Fokus auf Einheit');
  await page.getByRole('button', { name: 'Zurück zu den Fächern' }).click(); await page.waitForSelector('text=Wähle ein Fach');
  ok(await page.evaluate(() => document.activeElement?.id) === 'open-subject-deutsch', 'Zurück zu den Fächern: Fokus auf Fach');
  // Offline (Service Worker)
  await page.goto(`${BASE}#lernen`); await page.waitForTimeout(1500);
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload(); await page.waitForTimeout(800);
  await context.setOffline(true);
  await page.goto(`${BASE}?unit=deutsch-4-zeitformen#lernen`); await page.waitForSelector('text=Präteritum (Vergangenheit)', { timeout: 8000 }).catch(() => {});
  ok(await page.locator('.learning-lesson').count() === 7, 'Offline: Erklärteil lädt');
  await page.getByRole('button', { name: 'Üben', exact: true }).click(); await page.waitForSelector('.task-prompt', { timeout: 8000 }).catch(() => {});
  ok(await page.locator('.task-prompt').count() === 1, 'Offline: Übungen laden');
  for (const [id, heading, lessons, shot] of [['deutsch-4-faelle', 'Dativ (3. Fall)', 7, '07-faelle'], ['deutsch-4-satzglieder', 'Der Satzkern', 6, '08-satzglieder']]) {
    await page.goto(`${BASE}?unit=${id}#lernen`); await page.waitForSelector(`text=${heading}`, { timeout: 8000 }).catch(() => {});
    ok(await page.locator('.learning-lesson').count() === lessons, `Offline: ${id} – ${lessons} Erklärkarten`);
    ok(await page.getByRole('button', { name: 'Zurück zu Deutsch' }).count() === 1, `Offline: ${id} – Rückweg zu Deutsch`);
    await page.screenshot({ path: `${SHOTS}/${shot}.png`, fullPage: true });
    await page.getByRole('button', { name: 'Üben', exact: true }).click(); await page.waitForSelector('.task-prompt', { timeout: 8000 }).catch(() => {});
    ok(await page.locator('.task-prompt').count() === 1, `Offline: ${id} – Übungen laden`);
  }
  await context.setOffline(false);
  // Light theme screenshot desktop
  const desk = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
  await desk.goto(`${BASE}?unit=deutsch-4-zeitformen#lernen`); await desk.waitForSelector('.learning-lesson');
  await desk.screenshot({ path: `${SHOTS}/06-desktop-hell.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  ok(!overflow, 'Kein seitliches Verrutschen (390 px)');
  ok(errors.filter((e) => !/Failed to load resource/.test(e)).length === 0, `Keine Konsolenfehler ${errors.join(' | ')}`);
  await browser.close();
  log(failures ? `FEHLGESCHLAGEN: ${failures}` : 'ALLE PRÜFUNGEN BESTANDEN');
  process.exit(failures ? 1 : 0);
})();
