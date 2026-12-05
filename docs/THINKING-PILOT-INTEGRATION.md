# Nexoria – Integration Denk-Pilot Logik & Schlussfolgern

**Basis:** NEXORIA V0.9.6-RC2 (hochgeladener Quellstand)  
**Pilot:** 8 Aufgaben, Zielgruppe Junior 8–10 Jahre  
**Status:** Integrierter Testpilot, noch keine Produktionsfreigabe

## Technische Entscheidungen

- Es wird das bereits im Repository vorhandene zentrale Content-Schema `schemas/content.schema.json` (Content Record 1.3) verwendet. Es wird kein paralleles Thinking-Schema eingeführt.
- Die Kategorie `thinking.logic-reasoning` ist bereits im `public/content/registry/category-registry.json` registriert und aktiv.
- Denkaufgaben verwenden dasselbe Content-Grundmodell wie Wissensaufgaben: `topicId`, `competenceId`, `payload`, `sources`, `status`.
- Die Pilotdaten liegen unter `public/content/logic/logic-reasoning/tasks.json`.
- Bestehende UUID-basierte Content-IDs wurden beibehalten.
- Die acht Aufgaben wurden in das aktuelle Payload-Modell überführt. Single Choice nutzt `payload.options` und `payload.correctOptionIds`; Kurzantwort nutzt `payload.expectedAnswer`, `payload.acceptedAnswers` und `payload.normalization`.
- Die Kurzantwort-Normalisierung folgt dem vorhandenen Repository-Standard: `trim` und `case-insensitive`.
- Die Alterszielgruppe 8–10 Jahre ist im Pilotdokument und in der UI beschrieben. Das zentrale Content-Schema 1.3 besitzt kein `ageRange`-Feld; deshalb wurde kein nicht unterstütztes Feld in die Datensätze aufgenommen.
- Ergebnisse werden über die vorhandene `saveTaskResult`-Funktion lokal in IndexedDB gespeichert. Es wird kein neues Lernspeichersystem angelegt.

## Laufzeitverhalten

- Der Denkbereich lädt die Pilotdatei über `import.meta.env.BASE_URL`, damit der Pfad unter GitHub Pages funktioniert.
- Nur Aufgaben mit `domain: thinking`, Kategorie `thinking.logic-reasoning` und Status `draft` oder `reviewed` werden akzeptiert.
- Der Testpilot zeigt Fortschritt, Antwortprüfung, gestufte Hinweise, Lösungserklärung und Abschlussübersicht.
- Ergebnisstatus unterscheidet selbstständig gelöste und unterstützte richtige Antworten; falsche Antworten werden als `incorrect` gespeichert.
- Es gibt keine XP-Vergabe und keine neue Gamification-Logik.

## Validierungs- und Freigabestatus

- Content-Schema: vorhandenes Schema 1.3; keine Schema-Duplikation.
- Kategoriezuordnung: gegen das vorhandene aktive Registry-Element geprüft.
- Fachliche Vorprüfung: dokumentiert in den Review-Metadaten.
- Technische Prüfung: bewusst noch **nicht** als bestanden markiert.
- `status` bleibt deshalb `draft`.
- Ein erfolgreicher TypeScript-Produktionsbuild und ein echter Browser-/iPhone-Lauf wurden in dieser Umgebung nicht nachgewiesen. Vor einer Freigabe müssen `npm ci`, `npm run typecheck`, `npm run build`, `npm test` und ein iPhone-Test durchgeführt werden.

## Ausführung

```bash
npm ci
npm run validate:content
npm test
npm run typecheck
npm run build
```

Anschließend auf iPhone prüfen: Laden des Denk-Piloten, Single Choice, Kurzantwort inklusive Groß-/Kleinschreibung, Hinweise, Erklärung, nächster Schritt, Abschluss und persistente Speicherung nach Neuladen.
