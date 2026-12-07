# Nexoria – Integration Denkbereich „Knobelaufgaben“ RC8

**Projektstand:** 0.9.6-rc.8  
**Basis:** RC7 – Strategie & Planung  
**Kategorie:** `thinking.brain-teasers`  
**Status:** integrierter Pilotbestand, nicht zur Veröffentlichung freigegeben

## Umfang

28 neue Aufgaben in sieben Unterthemen mit jeweils vier Aufgaben:

1. Mathematische Knobeleien
2. Wiege- und Kombinationsrätsel
3. Streichholzrätsel
4. Alltagsprobleme
5. Querdenken
6. Mehrschritt-Rätsel
7. Überraschungsrätsel

Aufgabentypen: 14 Single Choice und 14 Kurzantworten. Schwierigkeitsverteilung: 10 leicht, 12 mittel, 6 schwer.

## Technische Integration

- Kategorie war im Kategorie-Register bereits aktiv; kein zweiter Registereintrag angelegt.
- Aufgaben liegen unter `public/content/logic/brain-teasers/tasks.json`.
- Denkbereich-Auswahl in `ThinkingPage.tsx` erweitert.
- Service-Worker-Precache erweitert.
- `validate:content` um den neuen Aufgabenbestand ergänzt.
- Neue Integrationstests unter `tests/test_brain_teasers_integration.py`.
- Antwort-Engine, UI-Interaktion und IndexedDB-Speicherung nicht verändert.

## Qualitäts- und Freigabestatus

Alle Aufgaben wurden auf eindeutige Aufgabenstellung, Lösung und Erklärung redaktionell vorgeprüft. Schema- und Integrationstests werden im QA-Report dokumentiert. Die Aufgaben haben `status: draft`; `review.checks.technical` bleibt `false`. Es wird keine Produktionsfreigabe behauptet.

## Einschränkungen

- Die bestehende Denk-Engine unterstützt hier nur Single Choice und Kurzantwort.
- Die Streichholzaufgaben sind als Mengen-Transfer-Rätsel textuell eindeutig modelliert, nicht als grafische Streichholzmanipulation.
- Ein vollständiger TypeScript-/Produktionsbuild und iPhone-/Offline-Test sind nur dann als bestanden zu werten, wenn sie in einer Umgebung mit installierten Abhängigkeiten tatsächlich ausgeführt wurden.
