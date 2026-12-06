# Nexoria – Integration Denkbereich: Logik & Schlussfolgern

**Version:** V0.9.6-RC4  
**Technische Basis:** RC3 Denk-Pilot  
**Pilotumfang:** 30 Aufgaben, Zielgruppe Junior 8–10 Jahre  
**Status:** integrierter Content-Teststand, keine Produktionsfreigabe

## Modulstruktur

| Modul | Aufgaben | Inhaltlicher Schwerpunkt |
|---|---:|---|
| Aussagenlogik | 6 | zwingende Folgerungen, Wenn-dann-Regeln, notwendige Bedingungen |
| Deduktion | 6 | Reihenfolgen, Bedingungen, Ausschlussverfahren |
| Zuordnungsrätsel | 6 | Personen-/Objektzuordnung, vollständige und widersprüchliche Bedingungen |
| Wahrheits- und Lügenrätsel | 6 | Wahrheitsbedingungen, konsistente Aussagen, Paradoxien |
| Detektivisches Denken | 6 | Indizien, Hypothesen, Ausschluss und Grenzen der Beweislage |

## Content-Verteilung

- 30 Aufgaben insgesamt; 22 neue Aufgaben, 8 bestehende Aufgaben unverändert übernommen.
- Schwierigkeitsgrade: 12 easy, 11 medium, 7 hard.
- Antworttypen: 15 single-choice und 15 short-answer.
- Alle Aufgaben verwenden `schemaVersion: 1.3`, Kategorie `thinking.logic-reasoning` und Status `draft`.
- IDs sind UUID-basierte Content-IDs und innerhalb des Pakets eindeutig.
- Nur die bereits von der Denk-UI unterstützten Antworttypen werden verwendet. Es wurden keine neuen UI- oder Engine-Typen eingeführt.

## Technische Entscheidungen

- Das vorhandene zentrale Content-Schema `schemas/content.schema.json` (Content Record 1.3) bleibt maßgeblich.
- Die vorhandene aktive Kategorie `thinking.logic-reasoning` im Kategorie-Register wird wiederverwendet.
- Die gemeinsame Denk-UI `src/features/logic/ThinkingPage.tsx` bleibt unverändert.
- Antwortprüfung, gestufte Hinweise, Lösungserklärung, Fortschritt und IndexedDB-Speicherung bleiben unverändert.
- Offline-Precache bleibt auf derselben Aufgaben-Datei; die Dateigröße wächst durch zusätzliche Datensätze, nicht durch neue Runtime-Komponenten.
- Es wurden keine XP- oder Gamification-Regeln ergänzt.

## Redaktionelle Qualitätssicherung

Die neuen Aufgaben wurden auf eindeutige Aufgabenstellung, korrekte Antwortreferenzen, Lösbarkeit bzw. bewusst fehlende Eindeutigkeit, Erklärung und Modulzuordnung geprüft. Zusätzliche Regressionstests prüfen unter anderem:

- genau sechs Aufgaben je Modul;
- eindeutige Content- und Options-IDs;
- ausschließlich unterstützte Antworttypen;
- korrekte Referenzierung der richtigen Single-Choice-Option;
- erwartete Kurzantworten sind in `acceptedAnswers` enthalten;
- ein Wahrheitsrätsel besitzt genau eine Lösung;
- zwei bewusst unterbestimmte bzw. widersprüchliche Fälle werden nicht fälschlich als eindeutige Lösung behandelt.

Die automatisierte Prüfung ersetzt keine unabhängige redaktionelle Freigabe durch einen Menschen. Der Status bleibt deshalb `draft`; `technical` bleibt `false`.

## Validierung und Tests

Erfolgreich ausgeführt:

```bash
python scripts/validate_content.py public/content/logic/logic-reasoning/tasks.json
npm test
```

Ergebnis: Content-Validierung 30/30 bestanden; Python-Test-Suite 53/53 bestanden; Node-Test-Suite 18/18 bestanden.

Nicht nachgewiesen:

- `npm run typecheck` und Produktionsbuild: nicht ausgeführt, da `node_modules` im Arbeitsstand nicht vorhanden waren.
- Browser-/iPhone-Test des erweiterten 30-Aufgaben-Bestands: nicht ausgeführt.
- Offline-Laufzeitprüfung mit dem erweiterten Bestand: nicht ausgeführt.

## Freigabekriterien vor Veröffentlichung

1. Unabhängige redaktionelle Prüfung aller 30 Aufgaben, insbesondere der Aufgaben mit absichtlich nicht eindeutiger Lösung.
2. `npm ci`, `npm run typecheck`, `npm run build` und `npm test` in einer vollständigen Entwicklungsumgebung.
3. iPhone-Test des vollständigen Aufgabenlaufs einschließlich Kurzantworten, Hinweisen, Erklärungen, Abschluss und persistenter Speicherung.
4. Offline-Test nach erfolgreichem Precache.
5. Erst nach bestandenen Prüfungen Statuswechsel von `draft` und technische Freigabe.
