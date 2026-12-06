# Release Notes – Nexoria V0.9.6 RC7

**Basis:** V0.9.6 RC6 – drei integrierte Denkbereiche
**Erweiterung:** Vierter Denkbereich „Strategie & Planung“
**Status:** integrierter Testkandidat, keine Produktionsfreigabe

## Inhalt

- 28 neue Aufgaben in `public/content/logic/strategy-planning/tasks.json`
- Sieben Unterthemen mit jeweils vier Aufgaben:
  1. Vorausdenken
  2. Wege & Labyrinthe
  3. Reihenfolge & Ablauf
  4. Ressourcenplanung
  5. Strategische Entscheidungen
  6. Spielstrategien
  7. Optimierungsaufgaben
- Antworttypen: 14 Single Choice, 14 Kurzantworten
- Schwierigkeitsverteilung: 10 leicht, 12 mittel, 6 schwer
- Alle Inhalte bleiben `draft`; technische Freigabe und Veröffentlichung sind nicht erteilt.

## Integration

- Die Kategorie `thinking.strategy-planning` war bereits im Kategorie-Register vorhanden und aktiv.
- Auswahl „Strategie & Planung“ in `ThinkingPage.tsx` ergänzt.
- Contentdatei wird über die bestehende Denk-Engine geladen.
- Bestehende Antwortprüfung und `saveTaskResult`-Lernspeicherung bleiben unverändert.
- Service-Worker-Precache um den neuen Contentpfad ergänzt.
- Content-Validierungsbefehl erweitert: berücksichtigt jetzt alle vier Denkbereiche einschließlich räumlichem Denken.
- Paketversion auf `0.9.6-rc.7` gesetzt.

## Prüfungen

- JSON-Schema-/Registry-Validierung aller vier Denkdateien: bestanden.
- Neue Strategie-Integrationstests: 8/8 bestanden.
- Python-Gesamttests: siehe QA-Report.
- Node-Testreihe: siehe QA-Report.
- TypeScript-/Vite-Produktionsbuild: nur dann als bestanden zu werten, wenn im Zielsystem mit installierten Dependencies ausgeführt.
- Browser-, iPhone- und Offline-Laufzeittests: offen.

## Abnahme

RC7 ist ein integrierter Testkandidat. Die 28 neuen Aufgaben bleiben `draft`. Die bestehende UI- und Antwortlogik wurde nicht funktional erweitert. Vor einer Freigabe sind Build, Browser-/iPhone-Test, Offline-Test und redaktionelle Abnahme erforderlich.
