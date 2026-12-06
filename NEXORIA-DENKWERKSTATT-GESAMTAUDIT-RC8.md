# NEXORIA DENKWERKSTATT – GESAMTAUDIT RC8

**Auditdatum:** 06.12.2026  
**Geprüfte Basis:** `NEXORIA-V0.9.6-RC8-DENKEN-KNOBELAUFGABEN.zip`  
**Auditumfang:** 142 Denkaufgaben in fünf Denkbereichen, Inhaltsdaten, UI-Routing, Antwortprüfung, Hinweise, Service-Worker-Precache und vorhandene automatisierte Tests.  
**Ergebnisstatus:** **NICHT RELEASE-FREIGEGEBEN – Korrekturen und Build-/Gerätetests erforderlich.**

## 1. Management Summary

Die RC8-Basis ist strukturell konsistent und die fünf Denkbereiche sind in der Denkseite registriert. Die Inhaltsdateien bestehen die vorhandene Content-Validierung. IDs und Kategorieverteilung sind formal sauber. Die automatisierten Regressionstests laufen erfolgreich.

Der Audit zeigt jedoch relevante Qualitätsmängel: fehlende Alterszuordnung, keine tatsächlich progressive/adaptive Reihenfolge in der Denkseite, mehrere lösungsgebende Hinweise, unvollständige Erklärungen bei Wiegeaufgaben, mehrdeutige Aufgabenbedingungen sowie eine zu textlastige Umsetzung des räumlichen Denkens. Der Produktionsbuild konnte wegen fehlender React-/Vite-Abhängigkeiten nicht verifiziert werden.

**Es wurden keine exakten doppelten Aufgabenstellungen gefunden.** Die Ähnlichkeitsanalyse markiert 33 Aufgabenpaare als Kandidaten (Textähnlichkeit ≥ 0,72); das sind nicht 33 Dubletten. Die redaktionelle Prüfung zeigt jedoch mehrere echte Kompetenz- und Aufgabencluster mit zu geringer Variation.

## 2. Bestandsaufnahme

| Denkbereich | Aufgaben | Leicht | Mittel | Schwer | Single Choice | Kurzantwort |
|---|---:|---:|---:|---:|---:|---:|
| Logik & Schlussfolgern | 30 | 12 | 11 | 7 | 15 | 15 |
| Muster & Reihen | 28 | 10 | 10 | 8 | 16 | 12 |
| Räumliches Denken | 28 | 12 | 11 | 5 | 20 | 8 |
| Strategie & Planung | 28 | 10 | 12 | 6 | 14 | 14 |
| Knobelaufgaben | 28 | 10 | 12 | 6 | 14 | 14 |
| **Gesamt** | **142** | **54** | **56** | **32** | **79** | **63** |

- 142 von 142 IDs sind eindeutig.
- 142 von 142 Datensätzen sind `draft`.
- Jede der vier 28er-Kategorien enthält sieben Unterthemen mit je vier Aufgaben; Logik enthält fünf Module mit je sechs Aufgaben.
- 142 von 142 Aufgaben besitzen kein `ageRange`-Feld.
- 128 Aufgaben besitzen zwei Hinweise; 14 besitzen nur einen Hinweis.
- Keine exakten doppelten Aufgabenstellungen.

Die Schwierigkeitsverteilung ist zahlenmäßig ausgewogen, aber keine Progressionsprüfung: Die Denkseite zeigt die Aufgaben in JSON-Reihenfolge. Eine adaptive oder aufsteigende Sortierung wird in `ThinkingPage.tsx` nicht angewendet.

## 3. Technische Regression

| Prüfung | Ergebnis | Einordnung |
|---|---|---|
| ZIP-Integrität | Bestanden | Archivtest ohne Fehler |
| JSON-Parsing | Bestanden | Alle fünf Denkdateien parsebar |
| Content-Validator | Bestanden | 142/142 Denkaufgaben; vollständiger Projektlauf ebenfalls erfolgreich |
| Python-Tests | Bestanden | 86/86 |
| Node-Tests | Bestanden | 18/18 |
| Denkbereich-Routing | Statisch bestätigt | Fünf Kategorien und Dateipfade in `ThinkingPage.tsx` |
| Service-Worker-Generator | Statisch bestätigt | Alle fünf Denkdateien in `scripts/generate-sw.mjs` enthalten |
| Service-Worker-Syntax | Bestanden | Generator und vorhandene `public/sw.js` syntaktisch prüfbar |
| TypeScript | Nicht verifizierbar | `react`, `react-dom`, `vite` und Typdeklarationen fehlen; `tsc --noEmit` kann nicht aussagekräftig abschließen |
| Produktionsbuild | Nicht ausgeführt/Blockiert | Kein gültiger `dist`-Build ohne Dependencies |
| Browser-/iPhone-/Offline-Test | Offen | In diesem Audit nicht ausgeführt |

**Service-Worker-Hinweis:** `public/sw.js` ist noch ein älterer Fallback-Stand (`nexoria-shell-v0.9.4`) und enthält die fünf Denkdateien nicht. Der Build-Generator erzeugt für den Produktionsordner einen aktuellen Service Worker inklusive der fünf Denkdateien. Da der Build nicht durchgeführt werden konnte, ist das tatsächlich auslieferbare Artefakt nicht verifiziert. Veröffentlichung ausschließlich über den erfolgreich gebauten `dist`-Ordner sicherstellen.

## 4. Priorisierte Befunde

### P1 – Vor Freigabe beheben

1. **Alters-/Zielgruppenbezug fehlt:** 142/142 Aufgaben haben kein `ageRange`. Junior (8–10), Senior (11–14) und Experte (ab 15) können deshalb nicht verlässlich zugeordnet werden.
2. **Keine Aufgabenprogression:** `ThinkingPage` rendert die JSON-Reihenfolge. Die adaptive Difficulty-/Task-Selection-Logik ist nicht an den Denkbereich angeschlossen.
3. **Hinweise verraten Lösungen:** mehrere zweite Hinweise nennen den Zielwert oder die vollständige Lösung. Besonders auffällig sind R02, R04, H01–H04, A02, L17 und M08.
4. **Build-Gate offen:** TypeScript-/Vite-Build und damit Produktionsartefakt nicht verifiziert.
5. **Mehrdeutige Aufgaben:** L28 schließt nicht ausdrücklich alle weiteren Personen mit Zugriff aus; M23 kann Option C als zyklisch verschobene Wiederholung des Blocks zulassen.
6. **Wiegeerklärungen unvollständig:** K05, K07 und K08 erläutern nicht vollständig, wie die Kugel/Münze innerhalb des angegebenen Wägungslimits identifiziert wird.

### P2 – Vor Veröffentlichung nacharbeiten

1. UI sagt „maximal zwei Wörter“, obwohl L10, L22, S16, K08 und K10 längere erwartete Antworten haben. Die Wortgrenze wird zwar nicht technisch erzwungen, ist aber irreführend.
2. Das geplante vierstufige Hilfesystem ist nicht umgesetzt; vorhanden sind ein bis zwei Hinweise plus Erklärung nach Antwortabgabe.
3. Inhaltliche Cluster sind zu ähnlich: K09–K12 (Streichholz-Haufen), K05–K08 (Wiegeprobleme), R01–R04 (Drehungen), S01/S04 (Spiegelkoordinaten), A01/A04 (Rasterwege), S05–S08 (Wegplanung) und S03/S21–S23 (Zug-/Spielsteinplanung).
4. Räumliches Denken ist zu textlastig; einige Aufgaben prüfen primär das Lesen bereits gegebener Aussagen statt räumlicher Vorstellung.
5. K15 setzt eine nicht explizit genannte Bootsbesetzung voraus; A01/A04 setzen eine nicht definierte Koordinatenkonvention voraus.
6. Kategorieauswahl enthält den überholten Text „Weitere Bereiche werden schrittweise ergänzt“.

## 5. Dubletten- und Überschneidungsanalyse

### Exakte Dubletten

**0** identische Aufgabenprompts im Bestand.

### Ähnlichkeitskandidaten

Die automatische Textanalyse ergab 33 Paare mit einer Ähnlichkeit von mindestens 0,72. Viele Treffer sind methodisch verwandt, aber nicht wortgleich oder inhaltlich identisch. Beispiele:

- W02/W04: derselbe 3×3×3-Würfel, aber unterschiedliche Anzahl bemalter Seiten.
- R01/R03: Pfeildrehung um 90° bei ähnlicher Ausgangsstruktur.
- S01/S04: Spiegelung einer Koordinate an den Achsen x=0 bzw. y=0.
- A01/A04: Rasterbewegung mit Himmelsrichtungen.
- M05/M07: Buchstabenfolge vorwärts bzw. rückwärts.
- M09/M11: wiederkehrende Symbolmuster.
- K09–K12: vier Varianten derselben Transferoperation bei Streichholzhaufen.

### Bereichsübergreifende Kompetenzüberschneidungen

- **Logik ↔ Knobelaufgaben:** Deduktion, Wahrheits-/Lügenlogik, Zuordnung und Wiegerätsel.
- **Strategie ↔ Räumliches Denken:** Rasterwege, Bewegungsfolgen und Positionsbestimmung.
- **Muster ↔ Räumliches Denken:** Drehungen und wiederkehrende Richtungsfolgen.
- **Logik ↔ Strategie:** Reihenfolgen, Abhängigkeiten und Zuordnungen.

Überschneidungen sind nicht grundsätzlich fehlerhaft. Die primäre Kompetenz sollte aber eindeutig sein; ergänzende Kompetenzen gehören als Metadaten an die Aufgabe.

## 6. Antwortprüfung und Hinweise

Die statische Antwortprüfung ist technisch einfach und konsistent: Single Choice vergleicht `correctOptionIds`; Kurzantworten vergleichen normalisierte Eingaben mit `acceptedAnswers`. Die Normalisierung umfasst bei den Denkaufgaben überwiegend `trim` und `case-insensitive`, nicht aber Synonyme, Satzzeichen oder semantisch gleichwertige Formulierungen.

Die UI bezeichnet Kurzantworten als „maximal zwei Wörter“. Fünf Aufgaben haben erwartete Lösungen mit mehr als zwei Wörtern: L10, L22, S16, K08 und K10. Bei L10 und L22 ist außerdem jeweils nur eine vollständige Satzform als akzeptierte Antwort hinterlegt.

Die Hinweise müssen redaktionell neu abgestuft werden. Ein Hinweis darf den Lösungsweg eröffnen, aber nicht die Antwort aussprechen. Die aktuelle Zählung von Hinweisen als `hintCount` ist technisch vorhanden; ihre Aussagekraft für Lernfortschritt sinkt, wenn ein Hinweis die Lösung direkt nennt.

## 7. Freigabeentscheidung

**RC8 bleibt ein Testkandidat und wird nicht für Produktion freigegeben.**

Freigabebedingungen:

1. P1-Aufgaben und Hinweis-Leaks korrigieren.
2. Alters-/Zielgruppenmapping und Schwierigkeitsprogression festlegen.
3. Antwortlängen-/Akzeptanzregeln mit UI vereinheitlichen.
4. Vollständige Lösungswege für K05/K07/K08 ergänzen.
5. TypeScript-Check und Vite-Produktionsbuild in einer vollständigen Dependency-Umgebung bestehen lassen.
6. Anschließend iPhone- und Offline-Abnahme aller fünf Bereiche durchführen.

## 8. Empfehlung für die nächste Revision

Keine neuen Denkaufgaben hinzufügen. Eine gezielte **RC9-Korrekturrunde** sollte zunächst die P1-Befunde beheben, anschließend P2-Befunde reduzieren und erst danach den gemeinsamen Gerätetest auslösen.
