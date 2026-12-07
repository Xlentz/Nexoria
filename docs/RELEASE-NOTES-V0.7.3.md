# Nexoria V0.7.3 – Korrektur der Aufgabenrotation

## Fehlerbild

Bei vollständig bearbeitetem Aufgabenbestand konnte die reguläre Aufgabenwahl auf ausschließlich zuletzt falsch beantwortete Aufgaben zusammenschrumpfen. Beispiel: Bei 25 Aufgaben mit 22 zuletzt richtigen und 3 zuletzt falschen Antworten wurden nur noch die 3 offenen Fehler angeboten.

## Änderung

`prioritizeLearningTasks()` stellt jetzt den vollständigen, zuvor durch Alters- und Schwierigkeitspräferenz zugelassenen Aufgabenpool bereit und ordnet ihn in drei Prioritätsgruppen:

1. Noch nicht beantwortete Aufgaben
2. Aufgaben mit zuletzt falschem Ergebnis
3. Bereits beantwortete Aufgaben mit zuletzt richtigem Ergebnis

Die Reihenfolge innerhalb der Gruppen bleibt erhalten. Damit bleibt die zuvor berechnete Schwierigkeitsreihenfolge innerhalb jeder Prioritätsgruppe bestehen.

Die reguläre Aufgabenwahl schließt beantwortete Aufgaben nicht mehr dauerhaft aus. Die explizite Funktion zur gezielten Fehlerwiederholung (`repeat=wrong`) bleibt unverändert und verwendet weiterhin ausschließlich offene Fehler.

## Unverändert

- Adaptive Schwierigkeitsentscheidung und Leistungsmodell
- Altersfilter und Schwierigkeitspräferenzen
- Speicherung und vorhandene Lernhistorie
- Content-Daten und Aufgaben-IDs
- Explizite Fehlerwiederholung

## Geänderte Dateien

- `src/engine/taskSelection.js`
- `src/features/knowledge/KnowledgePage.tsx`
- `tests/taskSelection.test.mjs`
- `package.json`
- `package-lock.json`

## Version

V0.7.3
