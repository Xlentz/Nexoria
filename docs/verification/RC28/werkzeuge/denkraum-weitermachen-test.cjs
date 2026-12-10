// RC28: Denkwerkstatt merkt sich den Fortschritt. Aufruf: node denkraum-weitermachen-test.cjs <BASE> <SHOTS> <REPO>
const { chromium, devices } = require('playwright'); const fs = require('fs');
const [BASE, SHOTS, REPO] = process.argv.slice(2);
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
const tasks = JSON.parse(fs.readFileSync(`${REPO}/public/content/logic/logic-reasoning/tasks.json`, 'utf8'));
const title = (p) => p.locator('#thinking-task-title').innerText();
async function answer(p, correct) {
  const name = (await title(p)).trim(); const task = tasks.find((x) => x.title === name);
  if (task.contentType === 'short-answer') await p.fill('.task-answer-input', correct ? task.payload.expectedAnswer : 'falsch');
  else { const c = task.payload.correctOptionIds[0]; const o = task.payload.options.find((x) => correct ? x.id === c : x.id !== c); await p.locator('.answer-option', { hasText: o.text }).first().click(); }
  await p.getByRole('button', { name: 'Antwort prüfen' }).click(); await p.waitForSelector('#thinking-feedback');
}
(async () => {
  const b = await chromium.launch(); const { defaultBrowserType, ...iphone } = devices['iPhone 13'];
  const ctx = await b.newContext({ ...iphone, deviceScaleFactor: 1 }); let p = await ctx.newPage(); const errs = [];
  const watch = (pg) => pg.on('pageerror', (e) => errs.push(e.message)); watch(p);
  await p.goto(BASE + '#denken'); await p.locator('.thinking-category-card').first().click();
  await p.getByRole('button', { name: 'Denkbereich starten' }).click();
  const t1 = (await title(p)).trim();
  await answer(p, true); await p.getByRole('button', { name: 'Nächste Aufgabe' }).click();
  await answer(p, false); await p.getByRole('button', { name: 'Nächste Aufgabe' }).click();
  await answer(p, true); // Aufgabe 3 beantwortet, App wird ohne „Nächste Aufgabe“ geschlossen
  await p.close(); p = await ctx.newPage(); watch(p);           // App schließen und neu öffnen
  await p.goto(BASE + '#denken'); await p.waitForSelector('.thinking-category-card');
  const card = await p.locator('.thinking-category-card').first().innerText();
  ok(/Weiter bei Aufgabe 4 von/.test(card), 'Übersicht zeigt „Weiter bei Aufgabe 4“');
  await p.locator('.thinking-category-card').first().click();
  const status = await p.locator('.thinking-resume-status').innerText();
  ok(/Aufgabe 4 von .* 2 richtig/.test(status), `Bereichsseite: „${status}“`);
  await p.screenshot({ path: `${SHOTS}/denken-weitermachen.png` });
  await p.getByRole('button', { name: 'Weitermachen bei Aufgabe 4' }).click();
  ok((await p.locator('.task-meta', { hasText: '/' }).first().innerText()).startsWith('4 /'), 'Weiter bei Aufgabe 4');
  const t4 = (await title(p)).trim(); ok(t4 !== t1, `Aufgabe 4: ${t4}`);
  // Unterbrechen und neu laden: Bereich bleibt in der Adresse
  await p.getByRole('button', { name: 'Unterbrechen' }).click();
  ok(p.url().includes('bereich=thinking.logic-reasoning'), 'Adresse enthält den Bereich');
  await p.reload(); await p.waitForSelector('.thinking-resume');
  ok(await p.getByRole('button', { name: 'Weitermachen bei Aufgabe 4' }).count() === 1, 'Nach Neuladen weiter im Bereich, Fortschritt da');
  // Startseite „Weitermachen“ öffnet den Denkbereich
  await p.getByRole('button', { name: 'Start' }).first().click(); await p.waitForSelector('.start-continue');
  await p.locator('.start-continue').getByRole('button', { name: 'Weitermachen' }).click();
  await p.waitForSelector('.thinking-resume'); ok(true, 'Startseite „Weitermachen“ öffnet Logik & Schlussfolgern mit Fortschritt');
  // Von vorne beginnen
  await p.getByRole('button', { name: 'Von vorne beginnen' }).click();
  ok((await p.locator('.task-meta', { hasText: '/' }).first().innerText()).startsWith('1 /'), 'Von vorne: Aufgabe 1');
  // Ganzen Bereich durchspielen: danach kein gespeicherter Fortschritt
  for (let i = 0; i < 60; i++) {
    await answer(p, true);
    const next = p.getByRole('button', { name: /Nächste Aufgabe|Ergebnis anzeigen/ }); const label = await next.innerText(); await next.click();
    if (/Ergebnis/.test(label)) break;
  }
  ok(/\/ \d+ richtig/.test(await p.locator('.pilot-score').innerText()), 'Ergebnisseite erreicht');
  ok(await p.evaluate(() => !JSON.parse(localStorage.getItem('nexoria.denken.v1') || '{}')['thinking.logic-reasoning']), 'Nach dem Abschluss ist der Fortschritt gelöscht');
  ok(errs.length === 0, 'keine Fehler ' + errs.join('; '));
  await b.close();
})();
