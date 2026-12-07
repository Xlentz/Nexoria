# Nexoria V0.7.2 – Integration Geschichte & Welt

## Änderungen
- Wissenswelt „Geschichte & Welt“ in der Wissensübersicht ergänzt.
- 25 Aufgaben unter `public/content/knowledge/geschichte-welt/tasks.json` eingebunden.
- Deep-Link `?world=history-world` wird unterstützt.
- Content Schema 1.2 integriert; Schema 1.1 bleibt für vorhandene Inhalte kompatibel.
- Content-Validierung umfasst jetzt alle drei integrierten Wissenswelten.
- Service Worker nimmt den Aufgabenbestand Geschichte & Welt in den Precache auf.

## Unverändert
- Adaptive-Difficulty-Engine, Altersfilter und Aufgabenauswahl.
- Lernstands- und Ergebnis-Speicherung.
- Natur & Umwelt sowie Zahlen & Mathematik.

## Inhaltsstatus
Die 25 neuen Aufgaben stehen wie die vorhandenen Aufgaben auf `draft`. Die bestehende App lädt Draft-Inhalte bereits; dieser Integrationsschritt ändert den Freigabestatus nicht.
