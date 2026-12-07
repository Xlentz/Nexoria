# Nexoria – Denkwerkstatt RC9: Qualitätskorrektur

**Projektversion:** 0.9.6 RC9  
**Auditbasis:** RC8-Gesamtaudit vom 06.12.2026  
**Bearbeitungsdatum:** 06.12.2026  
**Status:** Qualitätskorrektur integriert; keine Produktionsfreigabe

## 1. Umfang

Die fünf Denkbereiche wurden auf Basis des RC8-Auditpakets gezielt korrigiert. Der Bestand umfasst weiterhin 142 Aufgaben. Alle bestehenden Content-IDs wurden beibehalten; alle Datensätze haben `contentVersion: 2` und `schemaVersion: 1.4`.

| Denkbereich | Aufgaben | Leicht | Mittel | Schwer |
|---|---:|---:|---:|---:|
| Logik & Schlussfolgern | 30 | 12 | 11 | 7 |
| Muster & Reihen | 28 | 10 | 10 | 8 |
| Räumliches Denken | 28 | 12 | 11 | 5 |
| Strategie & Planung | 28 | 10 | 12 | 6 |
| Knobelaufgaben | 28 | 10 | 12 | 6 |
| **Gesamt** | **142** | **54** | **56** | **32** |

## 2. Umgesetzte P1-Korrekturen

### P1-01 – Alters- und Zielgruppenbezug

Alle 142 Denkaufgaben enthalten jetzt `ageRange: { "min": 8, "max": 10 }`. Dies kennzeichnet die empfohlene Pilotzielgruppe **Junior (8–10 Jahre)**. Es ist keine technische Altersbeschränkung. Die Schwierigkeitsstufen Leicht/Mittel/Schwer werden innerhalb dieser Pilotzielgruppe verstanden.

Das neue Content-Schema 1.4 ergänzt `ageRange`, ohne bestehende `categoryId`- oder `competenceId`-Werte zu verändern. Der Validator wählt das Schema anhand von `schemaVersion`.

### P1-02 – Schwierigkeitsprogression

`ThinkingPage` sortiert die Aufgaben beim Laden stabil nach `easy`, `medium`, `hard`. Die redaktionell angelegte Reihenfolge innerhalb derselben Schwierigkeitsstufe bleibt erhalten. Es gibt keine verpflichtende Zeitsteuerung.

Das ist eine statische Progression, keine adaptive Schwierigkeit. Adaptive Auswahl bleibt ein späterer Entwicklungsschritt.

### P1-03 – Antwort-Leaks in Hinweisen

Die im RC8-Audit identifizierten Hinweise wurden überarbeitet. Hinweise geben jetzt Denkrichtung, relevante Beziehung oder Methode vor, ohne den exakten Zielwert oder die vollständige Antwort zu nennen.

Ein automatisierter Exakttext-Abgleich zwischen richtiger Antwort und den zugehörigen Hinweisen findet aktuell **0 direkte Antworttreffer**. Semantische Qualität muss zusätzlich redaktionell und im iPhone-Test geprüft werden.

### P1-05 – Eindeutigkeit von Aufgaben

- **L28 – Der fehlende Schlüssel:** Zeitfenster und Personenkreis sind jetzt ausdrücklich geschlossen. Ava war im gesamten relevanten Zeitraum nicht im Haus; Ben und Cem waren beide dort. Nur „Ben oder Cem kommen infrage“ ist sicher.
- **M23 – Fehler im Symbolblock:** Startsymbol und feste Blockgrenze sind explizit. Option C ist jetzt eine gültige dreifache Wiederholung. Option A enthält den einzigen Fehler.
- **A02 – Sitzordnung:** Die tautologische Aufgabenstellung wurde durch eine eindeutige Vierer-Sitzordnung ersetzt. Richtige Antwort: Nils.

### P1-06 – Vollständige Wiege-Erklärungen

Die Erklärungen zu K05, K07 und K08 enthalten jetzt alle möglichen Ergebnisse der Wägungen (Gleichgewicht bzw. schwerere Seite) und führen die Strategie bis zur eindeutigen Identifikation aus.

### Eingabelimit

Die bisherige UI-Vorgabe „maximal zwei Wörter“ war mit mehreren korrekten Antworten unvereinbar. Das Eingabefeld erlaubt jetzt bis zu 120 Zeichen. Der längste erwartete Antworttext im Bestand umfasst 41 Zeichen.

## 3. Technische Änderungen

- `ThinkingPage.tsx`: Altersbereich zur Laufzeitvalidierung, Schwierigkeitsreihenfolge, korrigierter Eingabehinweis und Eingabelänge.
- `src/engine/thinkingTaskOrder.js`: stabile Sortierfunktion.
- `src/engine/thinkingTaskOrder.d.ts`: TypeScript-Deklaration.
- `schemas/content-1.4.schema.json`: optionales `ageRange`-Feld; bestehende stabile Kompetenz-IDs bleiben kompatibel.
- `scripts/validate_content.py`: versionsabhängige Schemaauswahl.
- `tests/thinkingTaskOrder.test.mjs`: drei Regressionstests.
- `tests/test_thinking_rc9_quality.py`: RC9-Qualitätstests.
- `package.json` und `package-lock.json`: Version 0.9.6-rc.9.
- `scripts/generate-sw.mjs` enthält weiterhin die fünf Denkaufgaben-Dateien für den Precache.

Alle 142 Aufgaben bleiben `status: draft`. Technische Review-Flags bleiben `false`.

## 4. Prüfergebnisse

| Prüfung | Ergebnis |
|---|---|
| `npm run validate:content` | Bestanden – alle 842 Projektinhalte |
| Python-Tests | 97/97 bestanden |
| Node-Tests | 21/21 bestanden |
| Denkaufgaben-IDs | 142/142 erhalten und eindeutig |
| Exakte Prompt-Dubletten | 0 |
| Exakte Antwort-Leaks in Hinweisen | 0 |
| TypeScript-Check | Nicht ausgeführt – Abhängigkeiten fehlen |
| Produktionsbuild | Nicht ausgeführt |
| iPhone-/Browser-/Offline-Test | Offen |

Die Installation mit `npm ci --offline` wurde mit `ENOTCACHED` abgebrochen, da benötigte Pakete nicht im lokalen npm-Cache vorhanden waren. Ein Online-Installationsversuch lieferte innerhalb der verfügbaren Ausführungszeit keine verwertbare Rückmeldung und wurde beendet. Deshalb sind TypeScript-Check und Vite-Produktionsbuild weiterhin nicht verifiziert.

## 5. Offene Punkte

### P1 – Release-Blocker

- **P1-04:** TypeScript-Check und Produktionsbuild müssen in einer Umgebung mit installierbaren Lockfile-Abhängigkeiten erfolgreich durchlaufen.

### P2 – Nachgelagerte Qualitätsarbeit

- 33 Ähnlichkeitspaare aus dem RC8-Audit sind Kandidaten für eine redaktionelle Prüfung auf Kompetenz- und Lösungsstrategie-Überschneidungen. Sie sind keine bestätigten Dubletten.
- Ein vierstufiges Hinweissystem ist noch nicht umgesetzt; bestehende Inhalte enthalten ein oder zwei Hinweise.
- Räumliches Denken ist überwiegend textbasiert. Visuelle und interaktive räumliche Aufgaben benötigen eine gesonderte Engine-Erweiterung.
- Die Schwierigkeit wird statisch aufsteigend sortiert; adaptive Auswahl ist noch nicht integriert.

## 6. Freigabestatus

**RC9 ist eine korrigierte Testversion, keine Produktionsfreigabe.**

Der Release-Gate bleibt offen, bis P1-04 technisch nachgewiesen und die App anschließend auf iPhone, Browser und im Offline-Betrieb getestet wurde.
