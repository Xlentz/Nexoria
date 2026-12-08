# Nexoria RC13 – separates technisches Testdatenpaket

## Zweck
Dieses Paket ergänzt die bestehende Nexoria-App um genau 10 synthetische Testaufgaben. Es dient ausschließlich dazu, Aufgabenladen, Antwortauswertung und lokale Lernfortschritts-Speicherung auf dem iPhone zu prüfen. Es ist **keine redaktionelle Veröffentlichung** der vorhandenen 808 geprüften Inhalte.

Alle Testaufgaben bleiben im Status `draft`, tragen den Titelpräfix `[TEST]` und liegen separat unter `test-content/`. Die Quelldaten unter `content/` werden nicht verändert.

## Einbau
1. ZIP entpacken.
2. Den Inhalt des ZIP in das Nexoria-Repository auf dem Branch `main` kopieren und die Dateien an den angegebenen Pfaden ergänzen/ersetzen.
3. Änderungen committen und pushen. Der normale Push-Workflow veröffentlicht weiterhin **keine** Testaufgaben.
4. GitHub öffnen: **Actions → Deploy Nexoria to GitHub Pages → Run workflow**.
5. `include_test_content` ausdrücklich auf **true** setzen und den Workflow starten.
6. Nach erfolgreichem Deployment auf dem iPhone öffnen: `https://xlentz.github.io/Nexoria/?nexoriaTest=1#start`.

## Erwartetes Verhalten
- In der App erscheint ein gelber Hinweis **TECHNISCHER TESTMODUS**.
- Die sieben Wissenswelten enthalten jeweils eine `[TEST]`-Aufgabe.
- Drei Denkbereiche enthalten jeweils eine `[TEST]`-Aufgabe; eine davon prüft Freitext-Eingabe.
- Insgesamt werden exakt 10 Testaufgaben bereitgestellt.
- Lernantworten werden über den bestehenden IndexedDB-Lernspeicher gespeichert.
- Der Testmodus bleibt bei der Navigation innerhalb der App aktiv.

## Rückkehr zum normalen App-Betrieb
Nach Abschluss der Tests den Workflow erneut manuell ausführen und `include_test_content` auf **false** setzen – oder einen normalen Push auf `main` auslösen. Der normale Build entfernt alle Test-Drafts aus `dist/`. Die Dateien unter `test-content/` und die regulären Quelldaten bleiben im Repository; sie werden nicht öffentlich ausgeliefert.

## Sicherheits- und Freigabegrenzen
- Der Sanitizer erhält Test-Drafts nur dann, wenn `NEXORIA_INCLUDE_TEST_CONTENT=true` gesetzt ist und ihre IDs exakt im `test-content/manifest.json` stehen.
- Unbekannte Drafts, `reviewed`-Datensätze und `retired`-Datensätze werden weiterhin aus dem Deployment entfernt.
- Die Testaufgaben sind synthetische technische Fixtures. Sie sind nicht als fachlich/didaktisch redaktionell freigegeben zu verstehen.
- Nach dem Test ist ein normaler Build erforderlich, damit die Testaufgaben nicht mehr im öffentlichen Deployment liegen.

## Verifikation im Erstellungsstand
- `npm test`: 119 Python-Tests und 31 Node-Tests bestanden (149/149).
- JSON-Schema-Validierung der 10 Testaufgaben: 10/10 bestanden.
- Simulierter Test-Build: exakt 10 Test-Drafts bleiben erhalten; alle übrigen nicht freigegebenen Datensätze werden entfernt.
- Simulierter Normal-Build: keine Testaufgabe bleibt im Deployment.
- TypeScript-/Vite-Produktionsbuild hier nicht abschließend verifiziert, da `node_modules` in der Arbeitskopie nicht vorhanden waren. Der GitHub-Workflow führt den Build nach `npm ci` aus.

## Geänderte App-/Pipeline-Dateien
- `.github/workflows/deploy-pages.yml`
- `scripts/merge-test-content.mjs`
- `scripts/sanitize-deployment.mjs`
- `src/app/App.tsx`
- `src/features/knowledge/KnowledgePage.tsx`
- `src/features/logic/ThinkingPage.tsx`
- `src/styles/app.css`
- `tests/testContentMode.test.mjs`
- `tests/test_rc13_audit_fixes.py` (Testabdeckung für expliziten Testmodus)
- `package.json`
- `test-content/`
