// Tastatur- und Fokus-Test (Playwright, Chromium).
// Aufruf: node tastatur-test.cjs http://localhost:4173/   (vorher: npm run build && npm run preview)
// Prüft: sichtbarer Fokus auf allen per Tab erreichbaren Elementen der Hauptseiten und dass der Fokus
// beim Öffnen einer Wissenswelt, nach „Antwort prüfen“ und nach „Nächste Aufgabe“ nicht verloren geht.
const { chromium } = require('playwright');
const BASE = process.argv[2];
(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  const active = () => page.evaluate(() => {
    const a = document.activeElement; if (!a || a === document.body) return { lost: true };
    const cs = getComputedStyle(a);
    return { lost: false, el: `${a.tagName.toLowerCase()}${a.id ? '#' + a.id : ''} "${(a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40)}"`, visible: cs.outlineStyle !== 'none' && cs.outlineWidth !== '0px' };
  });
  const report = { pages: {}, knowledge: [], thinking: {}, learning: {}, problems: [] };
  for (const hash of ['#start', '#wissen', '#denken', '#lernen', '#profil']) {
    await page.goto(BASE + hash); await page.waitForTimeout(800);
    let count = 0; const seen = new Set();
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab'); const a = await active();
      if (a.lost && count > 0) break; // Tab hat das Dokument am Ende verlassen (Rundlauf abgeschlossen)
      const key = await page.evaluate(() => { const a = document.activeElement; return a ? Array.from(document.querySelectorAll('*')).indexOf(a) : -1; });
      if (seen.has(key)) break; seen.add(key); count++;
      if (a.lost) report.problems.push(`${hash}: Fokus verloren`); else if (!a.visible) report.problems.push(`${hash}: kein sichtbarer Fokus auf ${a.el}`);
    }
    report.pages[hash] = count;
  }
  await page.goto(BASE + '#wissen'); await page.waitForSelector('button.knowledge-open:not([disabled])');
  await page.focus('button.knowledge-open'); await page.keyboard.press('Enter'); await page.waitForSelector('#pilot-task-title');
  await page.waitForTimeout(300);
  const open = await active(); if (open.lost) report.problems.push('Wissenswelt öffnen: Fokus verloren');
  for (let n = 0; n < 5; n++) {
    if (await page.locator('.task-answer-input').count()) { await page.focus('.task-answer-input'); await page.keyboard.type('x'); }
    else if (await page.locator('.matching-select').count()) { const s = page.locator('.matching-select'); for (let i = 0; i < await s.count(); i++) { await s.nth(i).focus(); await page.keyboard.press('ArrowDown'); } }
    else if (await page.locator('.answer-option').count()) { await page.locator('.answer-option').first().focus(); await page.keyboard.press('Space'); }
    await page.locator('button', { hasText: 'Antwort prüfen' }).focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(400);
    const afterCheck = await active();
    await page.locator('.feedback-next-action').focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(500);
    const afterNext = await active();
    report.knowledge.push({ afterCheck: afterCheck.el || 'VERLOREN', afterNext: afterNext.el || 'VERLOREN' });
    if (afterCheck.lost || afterNext.lost) report.problems.push(`Wissenswelt Aufgabe ${n + 1}: Fokus verloren`);
  }
  await page.goto(BASE + '#denken'); await page.waitForTimeout(800);
  const step = async (name, locator) => { await locator.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(600); const a = await active(); report.thinking[name] = a.el || 'VERLOREN'; if (a.lost) report.problems.push(`Denkwerkstatt ${name}: Fokus verloren`); };
  await step('Bereich öffnen', page.locator('.thinking-category-card').first());
  await step('Starten', page.locator('button', { hasText: 'Denkbereich starten' }));
  if (await page.locator('input.text-input').count()) { await page.locator('input.text-input').first().fill('1'); } else { await page.locator('.answer-option').first().focus(); await page.keyboard.press('Space'); }
  await step('Antwort prüfen', page.locator('button', { hasText: 'Antwort prüfen' }));
  await step('Nächste Aufgabe', page.locator('#thinking-feedback button'));
  await step('Runde beenden', page.locator('button', { hasText: 'Runde beenden' }));
  await step('Zurück', page.locator('button', { hasText: 'Zurück zu den Denkbereichen' }).first());
  // Tab „Lernen“ (RC22): Einheit öffnen, zum Üben wechseln, Aufgaben beantworten, Sortieren per Tastatur.
  await page.goto(BASE + '#lernen'); await page.waitForSelector('button.knowledge-open');
  const lstep = async (name, locator) => { await locator.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(500); const a = await active(); report.learning[name] = a.el || 'VERLOREN'; if (a.lost) report.problems.push(`Lernen ${name}: Fokus verloren`); else if (!a.visible) report.problems.push(`Lernen ${name}: kein sichtbarer Fokus auf ${a.el}`); };
  await lstep('Fach öffnen', page.locator('button.knowledge-open').first());
  await lstep('Einheit öffnen', page.locator('button.knowledge-open').first());
  await lstep('Jetzt üben', page.locator('button', { hasText: 'Jetzt üben' }));
  for (let n = 0; n < 4; n++) {
    if (await page.locator('.task-answer-input').count()) { await page.focus('.task-answer-input'); await page.keyboard.type('x'); }
    else if (await page.locator('.matching-select').count()) { const s = page.locator('.matching-select'); for (let i = 0; i < await s.count(); i++) { await s.nth(i).focus(); await page.keyboard.press('ArrowDown'); } }
    else if (await page.locator('.ordering-controls button:not([disabled])').count()) { await page.locator('.ordering-controls button:not([disabled])').first().focus(); await page.keyboard.press('Enter'); }
    else if (await page.locator('.answer-option').count()) { await page.locator('.answer-option').first().focus(); await page.keyboard.press('Space'); }
    await lstep(`Aufgabe ${n + 1} prüfen`, page.locator('button', { hasText: 'Antwort prüfen' }));
    await lstep(`Aufgabe ${n + 1} weiter`, page.locator('.feedback-next-action'));
  }
  await lstep('Zurück zum Fach', page.locator('button', { hasText: 'Zurück zu Deutsch' }));
  await lstep('Zurück zu den Fächern', page.locator('button', { hasText: 'Zurück zu den Fächern' }));
  report.errors = errors;
  console.log(JSON.stringify(report, null, 1));
  await browser.close();
  process.exit(report.problems.length || errors.length ? 1 : 0);
})();
