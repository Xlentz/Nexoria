# Release-Gate-Checkliste – Nexoria V0.9.6-RC13

**Stand:** 07.12.2026  
**Basis:** RC12-Quellstand und externes Audit vom 07.12.2026  
**Status:** Audit-Korrekturstand; keine Produktionsfreigabe

## Automatisiert bestanden

- [x] Content-Schema: 842/842 Aufgaben aus 12 Inhaltsdateien
- [x] Eindeutige IDs: 842/842; keine ID-Dubletten
- [x] Python-Regression: 119/119
- [x] Node-Regression: 24/24
- [x] Sieben Wissenswelten: Quality Gates 7/7 `PASS_WITH_EDITORIAL_REVIEW`; zwei redaktionelle Hinweise bleiben (Sprache & Kommunikation, Zahlen & Mathematik)
- [x] Service-Worker- und Generator-Syntaxprüfung bestanden
- [x] Statischer Service-Worker-Precache: 22 Pfade, keine fehlenden statischen Dateien
- [x] 109 geänderte Aufgaben gegenüber RC12; alle Content-IDs unverändert, jeweilige `contentVersion` um 1 erhöht
- [x] Import-Batch-Quelldateien unverändert erhalten

## Produktionsfreigabe – offen / blockiert

- [ ] `npm ci` in einer Umgebung mit Registry-Zugriff erfolgreich (lokal nicht möglich: Registry-Verbindung/Cache fehlte)
- [ ] `npm run typecheck` mit installierten React-/Vite-Abhängigkeiten erfolgreich (nicht nachgewiesen; Typdeklarationen fehlen)
- [ ] `npm run build` einschließlich Vite-Build und Service-Worker-Generierung erfolgreich (nicht ausgeführt; Vite-Abhängigkeiten fehlen)
- [ ] Erfolgreicher GitHub-Actions-Lauf für genau diesen RC13-Quellstand dokumentiert (kein Repository-/Actions-Zugriff in dieser Sitzung)
- [ ] Browser-Smoke-Test für Navigation, Wissens- und Denkbereiche, Dialoge und Antwortfeedback
- [ ] iPhone/Safari- und Tablet-Abnahme
- [ ] PWA-Installation, Offline-Start, Aufgaben-Offlinezugriff und Update-Verhalten auf realen Geräten
- [ ] WCAG-2.2-AA-Prüfung einschließlich Tastatur, Fokus, Screenreader, Zoom, Kontrast und Touch-Zielen
- [ ] Menschliche redaktionelle Freigabe und Statuswechsel auf `published` nach fachlicher Einzelprüfung
- [ ] Quellenlinks auf Erreichbarkeit und inhaltliche Belegkraft geprüft
- [ ] Antwortlängen-Bias, Redundanz, Schwierigkeit und Zielgruppenangemessenheit über den Gesamtbestand geprüft
- [ ] Denkwerkstatt: Personalisierung, gezielte Wiederholung falscher Aufgaben und UI-/E2E-Tests ergänzt

## Aktueller Inhaltsstatus

Die Freigabestatus lauten: **0 `draft`, 808 `reviewed`, 34 `retired`, 0 `published`**. Die App liefert ausschließlich valide `published`-Aufgaben aus; die Lernbereiche sind deshalb derzeit leer. Bei einer öffentlichen statischen GitHub-Pages-Auslieferung bleiben die JSON-Dateien direkt abrufbar – Statusfelder sind kein Zugriffsschutz.

## Verifikationsgrenzen

Der TypeScript-Check wurde nach einem unvollständigen npm-Installationsversuch erneut aufgerufen; er scheitert in dieser Umgebung an fehlenden React-/React-DOM-Typdeklarationen. `npm ci --offline` scheitert mit `ENOTCACHED`, weil erforderliche Pakete nicht im npm-Cache liegen. Ein erfolgreicher Vite-Build wurde deshalb nicht ausgeführt. Diese Umgebungsgrenze ist kein bestandener Check und kein belegter Quellcodefehler. Python-, Node-, Schema- und Service-Worker-Syntaxprüfungen ersetzen diese Prüfungen nicht.

**Freigabeentscheidung:** RC13 ist ein korrigierter Prüfstand. Der Produktions-Release bleibt **BLOCKED**, bis Build/CI, redaktionelle Freigabe und Geräte-/Offline-Abnahme dokumentiert sind.


## Content-Audit-Fortschritt (07.12.2026)

- Natur & Umwelt, Batch 01 (Datensätze 1–25): 23 `reviewed`, 2 `retired`, 0 `draft`.
- Natur & Umwelt, Batch 02 (Datensätze 26–50): 20 `reviewed`, 5 `retired` (nach Cross-Batch-Abgleich).
- Natur & Umwelt, Batch 03 (Datensätze 51–75): 24 `reviewed`, 1 `retired`.
- Zahlen & Mathematik, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Zahlen & Mathematik, Batch 02 (Datensätze 26–50): 25 `reviewed`.
- Zahlen & Mathematik, Batch 03 (Datensätze 51–75): 25 `reviewed`.
- Zahlen & Mathematik, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Sport & Bewegung, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Sport & Bewegung, Batch 02 (Datensätze 26–50): 24 `reviewed`, 1 `retired`.
- Sport & Bewegung, Batch 03 (Datensätze 51–75): 20 `reviewed`, 5 `retired`.
- Sport & Bewegung, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Technik & Digitales, Batch 01 (Datensätze 1–25): 22 `reviewed`, 3 `retired`.
- Technik & Digitales, Batch 02 (Datensätze 26–50): 20 `reviewed`, 5 `retired`.
- Technik & Digitales, Batch 03 (Datensätze 51–75): 24 `reviewed`, 1 `retired`.
- Technik & Digitales, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Geschichte & Welt, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Geschichte & Welt, Batch 02 (Datensätze 26–50): 24 `reviewed`, 1 `retired`.
- Geschichte & Welt, Batch 03 (Datensätze 51–75): 25 `reviewed`.
- Geschichte & Welt, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Sprache & Kommunikation, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Sprache & Kommunikation, Batch 02 (Datensätze 26–50): 25 `reviewed`.
- Sprache & Kommunikation, Batch 03 (Datensätze 51–75): 23 `reviewed`, 2 `retired`.
- Sprache & Kommunikation, Batch 04 (Datensätze 76–100): 24 `reviewed`, 1 `retired`.
- Denkraum – Knobelaufgaben: 27 `reviewed`, 1 `retired`.
- Denkraum – Räumliches Denken: 27 `reviewed`, 1 `retired`.
- Denkraum – Muster & Zahlenfolgen: 28 `reviewed`.
- Denkraum – Logisches Denken: 30 `reviewed`.
- Denkraum – Strategie & Planung: 25 `reviewed`, 3 `retired`.
- Natur & Umwelt: zwei Datensätze wurden nach Wissenschaft & Weltall umklassifiziert und dort `reviewed`.
- Gesamtbestand: 842 Datensätze; 808 `reviewed`, 0 `draft`, 34 `retired`, 0 `published`.
- Alle 742 ursprünglichen Entwürfe sind entschieden: 708 zusätzlich `reviewed`, 34 `retired`; es verbleiben keine `draft`-Datensätze.
- Das Content-Audit ersetzt nicht die formale menschliche redaktionelle Freigabe und nicht die technische Produktionsabnahme.


## Technische Nachprüfung (07.12.2026, nach Content-Audit)

- [x] `npm run validate:content`: 842/842 kanonische Datensätze erfolgreich validiert.
- [x] `npm test`: 119/119 Python-Tests und 24/24 Node-Tests bestanden. Veraltete Testannahmen zu Draft-Status und früheren Kategorieumfängen wurden durch konkrete Assertions für den aktuellen Auditbestand ersetzt.
- [x] Mathematik-Quality-Gate: `PASS_WITH_EDITORIAL_REVIEW`, 100 Aufgaben, 0 Blocker, 1 Hinweis.
- [x] Sport-Quality-Gate: `PASS_WITH_EDITORIAL_REVIEW`, 100 Aufgaben, 0 Blocker, 0 Hinweise.
- [x] Service-Worker- und Generator-Syntax: `node --check` erfolgreich.
- [x] Release-Gate korrigiert: `retired`-Datensätze blockieren nicht mehr; 808 aktive `reviewed`-Datensätze blockieren bis zur formalen Veröffentlichung.
- [ ] `npm ci`, TypeScript und Vite-Build: wegen fehlender Registry-Verbindung und fehlendem npm-Cache nicht nachgewiesen.
- [ ] GitHub Actions, Geräte-/Browser-/PWA-/Offline-Abnahme und menschliche redaktionelle Freigabe: offen.

**Aktuelles Gate-Ergebnis:** `BLOCKED` – 842 Aufgaben, 808 `reviewed` warten auf `published`, 34 `retired` sind ausgenommen, 0 `published`.
