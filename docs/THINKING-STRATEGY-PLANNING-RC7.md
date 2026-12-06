# Nexoria – Integration Strategie & Planung (RC7)

## Ergebnis

Der vierte Denkbereich `thinking.strategy-planning` wurde in die bestehende Denkwerkstatt integriert. Der Kategorieeintrag war im Registry bereits aktiv; die Umsetzung ergänzt Auswahl, Contentdatei, Offline-Precache und Qualitätstests.

## Umfang

Datei: `public/content/logic/strategy-planning/tasks.json`

- 28 Aufgaben
- 7 Unterthemen mit je 4 Aufgaben
- 14 Single Choice und 14 Kurzantworten
- Schwierigkeitsverteilung: 10 easy, 12 medium, 6 hard
- Alle Aufgaben `draft`
- Alle 28 IDs neu und eindeutig; keine Überschneidung mit den drei bestehenden Denkbeständen

Unterthemen:

1. Vorausdenken
2. Wege & Labyrinthe
3. Reihenfolge & Ablauf
4. Ressourcenplanung
5. Strategische Entscheidungen
6. Spielstrategien
7. Optimierungsaufgaben

## Technische Änderungen

- `src/features/logic/ThinkingPage.tsx`: Bereichsauswahl um Strategie & Planung ergänzt.
- `scripts/generate-sw.mjs`: neuen Aufgabenpfad in den Precache aufgenommen.
- `package.json`: `validate:content` umfasst nun alle vier Denkbereiche, einschließlich Räumliches Denken und Strategie & Planung.
- `package.json` und `package-lock.json`: Version auf `0.9.6-rc.7` synchronisiert.
- `tests/test_strategy_planning_integration.py`: acht Integrationstests ergänzt.
- Keine Änderung an Antwortprüfung, Lernspeicherung oder den bestehenden UI-Interaktionen.

## Prüfergebnisse

- JSON-Schema-/Registry-Validierung aller vier Denkbestände: 114/114 Datensätze bestanden.
- Gesamte Python-Testreihe: 78/78 bestanden.
- Node-Testreihe: 18/18 bestanden.
- IDs über alle vier Denkbereiche: 114/114 eindeutig.
- Aufgabenverteilung, Antwortreferenzen, erlaubte Antworttypen, Status `draft`, Auswahl und Precache: automatisiert geprüft.

## Nicht abgeschlossen / Einschränkungen

- `npm run build` wurde versucht, scheiterte beim TypeScript-Schritt, weil `node_modules` im Arbeitsverzeichnis fehlt. Fehlende React-/React-DOM-Typen und Vite-Abhängigkeiten erzeugen Folgefehler. Ein Vite-Produktionsbuild wurde nicht erreicht.
- Browser-, iPhone- und Offline-Laufzeittests sind offen.
- Redaktionelle Endabnahme ist offen.
- Die bestehende Oberfläche unterstützt für den Denkbereich nur Single Choice und Kurzantwort. Es wurden deshalb keine neuen interaktiven Spielfeld- oder Drag-and-drop-Typen eingeführt.

## Freigabestatus

RC7 ist ein integrierter Testkandidat. Keine Produktionsfreigabe. Die 28 neuen Aufgaben bleiben `draft`; `review.checks.technical` bleibt `false`.
