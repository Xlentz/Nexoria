# Nexoria V0.9.6-RC9 – Release Notes

**Status:** integrierter Release Candidate / Testversion  
**Datum:** 06.12.2026

## Denkwerkstatt vollständig integriert

- Alle fünf Denkbereiche sind in der bestehenden App-Navigation erreichbar.
- 142 Aufgaben aus fünf JSON-Dateien sind eingebunden.
- Aufgabenbestand: Logik 30, Muster 28, Räumliches Denken 28, Strategie 28, Knobelaufgaben 28.
- Altersmetadaten Junior 8–10 für alle 142 Aufgaben.
- Stabile Reihenfolge leicht → mittel → schwer.
- Freitextantworten bis 120 Zeichen statt der vorherigen Zwei-Wort-Begrenzung.
- Hinweise, Antwortprüfung, Erklärungen und lokale Ergebnisspeicherung integriert.
- Mehrdeutigkeiten in L28, M23 und A02 korrigiert.
- Erklärungen für K05, K07 und K08 vervollständigt.
- Identifizierte direkte Antwort-Leaks in Hinweisen überarbeitet.

## Technische und inhaltliche Prüfung

- Python: 97/97 Tests bestanden.
- Node: 21/21 Tests bestanden.
- Content-Validierung: 842/842 Datensätze bestanden.
- Alle 142 Denkaufgaben behalten den Status `draft`; keine redaktionelle Produktionsfreigabe.

## Noch offen

- npm-Abhängigkeitsinstallation in der Erstellungsumgebung nicht abgeschlossen.
- TypeScript-Prüfung und Vite-Produktionsbuild deshalb nicht erfolgreich nachgewiesen.
- iPhone-/Safari-/Offline-Abnahme ausstehend.
- 33 Ähnlichkeitspaare aus dem RC8-Audit müssen noch manuell auf inhaltliche Überschneidung geprüft werden.
- Kein automatisches GitHub-Pages-Deployment in dieser Version.

**RC9 ist eine integrierte Testversion, keine Produktionsfreigabe.**
