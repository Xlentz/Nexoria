# Nexoria V0.5.0 Alpha – Integrationsbericht

## Umgesetzt
- Content Schema 1.1 in `schemas/content.schema.json`.
- 100 Datensätze im Pilot-Lernpfad.
- `topicId` und `competenceId` im Laufzeittyp `ContentTask`.
- IndexedDB Datenbankversion 2: neuer Index `by-topic-and-date` und Store `topic-performance`.
- Adaptive Leistungsberechnung filtert ausschließlich Ergebnisse des jeweiligen `topicId`.
- Themenbezogene Wiederholungsabfrage und Topic-aware Aufgabensortierung.
- Alte V1-Pilotdaten ohne `topicId` bleiben erhalten und werden nicht willkürlich zugeordnet.
- Alle Aufgaben bleiben `draft`.

## Prüfungen
- Content-Schema-Validierung: 100/100 bestanden.
- Validator-Unit-Tests: 9/9 bestanden.
- Adaptive-Engine-Tests: 23/23 bestanden, einschließlich Themen-Isolationstest.
- Storage-Modul isoliert mit TypeScript geprüft.

## Offen
- Vollständiger React/TypeScript-App-Typecheck und Vite-Build: nicht ausführbar, da npm-Abhängigkeiten in dieser Umgebung nicht vollständig installiert werden konnten.
- Browser-/iPhone-Laufzeittest und IndexedDB-Upgrade-Test offen.
- Vollständiger didaktischer Gesamtaudit und Dublettenabgleich gegen andere Kategorien offen.

## Freigabe
Integrierter Alpha-Entwicklungsstand, keine Produktionsfreigabe.
