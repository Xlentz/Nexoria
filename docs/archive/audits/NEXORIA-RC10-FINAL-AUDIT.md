# Nexoria V0.9.6-RC10 – Finales App- und Content-Audit

**Auditstand:** 06.12.2026  
**Basis:** RC9 GitHub-Projektpaket, RC10-Korrekturen  
**Ergebnis:** Integrierte Testversion mit bestandener automatisierter Regression; keine Produktionsfreigabe.

## 1. Gesamturteil

Nexoria besitzt eine konsistente App-Grundstruktur mit den fünf freigegebenen Hauptbereichen. Die sieben Wissenswelten und fünf Denkbereiche sind in die Daten- und Navigationsstruktur eingebunden. Die automatisierten Regressionstests und die Schema-Validierung sind bestanden.

Die verbleibenden Hauptrisiken liegen nicht in den jetzt getesteten Kernpfaden, sondern in drei noch offenen Freigabedimensionen:

1. Der vollständige TypeScript-/Vite-Produktionsbuild konnte in dieser Umgebung wegen nicht verfügbarer npm-Abhängigkeiten nicht bestätigt werden.
2. Inhalte sind noch nicht vollständig redaktionell freigegeben. Statische JSON-Dateien enthalten 742 `draft`- und 100 `reviewed`-Datensätze; kein Datensatz steht auf `published`.
3. Reale Browser-, iPhone-/Safari-, Offline- und WCAG-2.2-AA-Abnahmen sind noch offen.

RC10 ist damit ein belastbarer Integrations- und Testkandidat, aber kein veröffentlichungsreifer Stand.

## 2. Prüfungsumfang

| Bereich | Geprüfter Umfang |
|---|---|
| App-Struktur | Start, Wissen, Denken, Lernen, Profil |
| Wissen | 7 Wissenswelten, 700 Aufgaben |
| Denken | 5 Denkbereiche, 142 Aufgaben |
| Inhaltspakete | 12 JSON-Dateien, 842 Aufgaben insgesamt |
| Lokale Speicherung | Profil via Browser-Speicher, Lernhistorie via IndexedDB |
| PWA | Manifest, Icons, Service-Worker-Generator und Aufgaben-Precache |
| Qualitätssicherung | Python-/Node-Regression, Content-Schema, sieben Wissens-Quality-Gates, Release-Gate |

## 3. Automatisierte Prüfergebnisse

| Prüfung | Ergebnis | Einordnung |
|---|---:|---|
| Python-Regression | 101/101 | bestanden |
| Node-Regression | 24/24 | bestanden |
| Content-Schema | 842/842 | bestanden |
| Eindeutige Aufgaben-IDs | 842/842 | keine ID-Dubletten |
| Exakt gleiche normalisierte Prompts | 0 | keine exakten Prompt-Dubletten |
| TypeScript-Syntax/Transpile | 13 ausführbare TS-/TSX-Dateien transpiliert; 17 Dateien einschließlich Deklarationen geparst; 0 Syntaxdiagnosen | bestanden; kein vollständiger Typcheck |
| Quality Gates Wissen | 7/7 ohne Blocker | redaktionelle Warnungen offen |
| Service-Worker-Inventar | Registry + 12 Aufgabenpakete vorhanden | statisch geprüft und getestet |
| PWA-Manifest-Icons | Dateien vorhanden | statisch geprüft und getestet |
| Produktions-Content-Gate | BLOCKED | erwartungsgemäß; 842 Datensätze nicht `published` |

### 3.1 Redaktionelle Warnhinweise in Wissen

Die sieben automatisierten Wissens-Quality-Gates melden zusammen 164 Warnhinweise, aber keine strukturellen Blocker:

| Warnungstyp | Anzahl |
|---|---:|
| Sehr kurze Antwortoption – Plausibilität redaktionell prüfen | 140 |
| Fragestellung ohne Fragezeichen – Form prüfen | 19 |
| Erklärung möglicherweise zu knapp | 4 |
| Lange Fragestellung – Lesbarkeit prüfen | 1 |
| **Gesamt** | **164** |

Die Warnungen sind Prüfkandidaten, keine automatisch festgestellten Fehler. Besonders kurze Optionen können bei Zahlen, Farben, Namen oder Begriffen sachlich sinnvoll sein. Sie müssen im Kontext der jeweiligen Aufgabe beurteilt werden.

### 3.2 Inhaltlicher Status

| Status | Anzahl |
|---|---:|
| `draft` | 742 |
| `reviewed` | 100 |
| `published` | 0 |

Die 100 als `reviewed` markierten Aufgaben stammen aus Wissenschaft & Weltall. Alle 142 Denkaufgaben sind `draft`. Bei den 700 Wissensaufgaben sind 100 `reviewed` und 600 `draft`.

Da die Inhalte als statische JSON-Dateien ausgeliefert werden, ist `draft` kein Zugriffsschutz. Wer eine öffentliche GitHub-Pages-Version bereitstellt, kann die Dateien direkt abrufen. Das Produktions-Gate blockiert deswegen aktuell korrekt.

### 3.3 Hinweise und Aufgabenvielfalt

- Alle 100 Aufgaben in Natur & Umwelt haben aktuell keine Hinweise. Das ist ein redaktioneller Optimierungsbedarf; die automatische Inhaltsprüfung fordert Hinweise nicht zwingend für jeden Aufgabentyp.
- Die übrigen Wissenswelten enthalten Hinweise.
- Die 142 Denkaufgaben haben ein bis zwei Hinweise; ein vierstufiges Hinweissystem ist noch nicht umgesetzt.
- Die Denkaufschgaben sind statisch von leicht über mittel bis schwer sortiert. Eine adaptive Denk-Schwierigkeit ist nicht integriert.

### 3.4 Schwierigkeitsverteilung

**Wissen**

| Wissenswelt | Leicht | Mittel | Schwer |
|---|---:|---:|---:|
| Geschichte & Welt | 34 | 51 | 15 |
| Natur & Umwelt | 34 | 45 | 21 |
| Sport & Bewegung | 32 | 57 | 11 |
| Sprache & Kommunikation | 59 | 40 | 1 |
| Technik & Digitales | 38 | 55 | 7 |
| Wissenschaft & Weltall | 46 | 48 | 6 |
| Zahlen & Mathematik | 40 | 40 | 20 |

Die auffälligste Verteilung ist Sprache & Kommunikation mit nur einer als schwer eingestuften Aufgabe. Technik & Digitales und Wissenschaft & Weltall haben ebenfalls vergleichsweise wenige schwere Aufgaben. Das ist keine automatische Falscheinstufung, sollte aber bei der nächsten redaktionellen Schwierigkeitskalibrierung geprüft werden.

**Denken**

Gesamt: 54 leicht, 56 mittel, 32 schwer. Pro Bereich:

| Denkbereich | Leicht | Mittel | Schwer |
|---|---:|---:|---:|
| Logik & Schlussfolgern | 12 | 11 | 7 |
| Muster & Reihen | 10 | 10 | 8 |
| Räumliches Denken | 12 | 11 | 5 |
| Strategie & Planung | 10 | 12 | 6 |
| Knobelaufgaben | 10 | 12 | 6 |

Die Reihenfolge ist technisch stabil sortiert; sie ist keine adaptive Auswahl nach gemessenem Kompetenzstand.

## 4. In RC10 umgesetzte Korrekturen

1. **Wiederholungszähler auf Start:** Der globale Fehlerzähler berücksichtigte zuvor auch falsche Denkaufgaben, obwohl der vorhandene Wiederholungsmodus ausschließlich Wissensaufgaben lädt. Er zählt jetzt nur offene Fehler aus Wissenswelten.
2. **Altbestand-Kompatibilität:** Ältere Natur-&-Umwelt-Lernresultate ohne `categoryId` werden über ihr `nature.*`-Themenpräfix weiterhin als Wissensresultate erkannt.
3. **Kompetenzhistorie:** `getCurrentTaskResults(competenceId)` filterte zuvor über die falsche Kategorie-ID. Die Funktion filtert jetzt korrekt nach `competenceId` und ermittelt danach das letzte Ergebnis je Aufgabe.
4. **IndexedDB-Verbindung:** Ein `versionchange` schließt die alte Verbindung und setzt den lokalen Verbindungs-Cache zurück.
5. **Startseiten-Texte:** Nicht vorhandene Inhalte werden nicht länger als „noch nicht bereit“ dargestellt; die verfügbaren Wissens- und Denkbereiche werden korrekt benannt.
6. **Schwierigkeitspräferenz:** Die Profileinstellungen erläutern jetzt, dass die Präferenz die Aufgabenpriorisierung in Wissen betrifft. Die Denkwerkstatt verwendet weiterhin die feste Reihenfolge leicht → mittel → schwer.
7. **Release-Absicherung:** Ein separates `npm run release:gate` prüft den Veröffentlichungsstatus sämtlicher statisch ausgelieferter Aufgaben.
8. **Qualitätsprüfung:** Der GitHub-Workflow führt das redaktionell-strukturelle Quality Gate für alle sieben Wissenswelten aus.
9. **Regressionen:** Die Filterlogik einschließlich älterer Natur-Datensätze ist durch zusätzliche Node-Tests abgesichert.

## 5. Denkwerkstatt – Dubletten und fachliche Abgrenzung

Das RC8-Audit ermittelte 33 Ähnlichkeitspaare ab einem Ähnlichkeitsschwellenwert von 0,72. Der aktuelle Bestand hat weiterhin keine exakt identischen normalisierten Aufgabenstellungen. Die Ähnlichkeitspaare sind daher nicht mit bestätigten Dubletten gleichzusetzen.

Die auffälligsten Themencluster sind Würfelbemalung, einfache Zahlen-/Buchstabenfolgen, Richtungsdrehungen, Rasterwege und einzelne Streichholz-/Haufenvarianten. Diese Paare sollten redaktionell auf unterschiedliche Denkoperationen, Lösungswege und Lernziele geprüft werden. Keine automatische Löschung wurde vorgenommen, damit keine sinnvollen Varianten verloren gehen.

## 6. Architektur- und Produktlücken gegenüber Master-Revision V1.1

| Funktion | Stand | Konsequenz |
|---|---|---|
| Fünf-Punkte-Navigation | vorhanden | entspricht der freigegebenen Struktur |
| Wissenswelten und Denkbereiche | eingebunden | Inhalte sind technisch geladen und testbar |
| Lernakademie | Platzhalter | noch keine systematischen Lernmodule |
| Adaptives Lernen | teilweise vorbereitet | Performance-Speicher/Schwierigkeitspräferenz sind kein vollständiger adaptiver Lernplan |
| Spaced Repetition | unvollständig | keine vollständige individuelle Intervallberechnung |
| Lernstand Export/Import | nicht integriert | lokale Lernstände können nicht regulär gesichert/wiederhergestellt werden |
| Offline-PWA | Quell-/Precache-Basis vorhanden | tatsächliche Geräte- und Offline-Abnahme offen |
| WCAG 2.2 AA | teilweise semantische Grundlagen vorhanden | vollständige manuelle und automatisierte Abnahme offen; Dialoge verwalten Fokus/Escape nicht vollständig |
| Update-Verhalten | Service Worker vorhanden | Hinweis-/Entscheidungsverhalten für Nutzer bei App-Updates nicht abgenommen |

## 7. Technische Einschränkungen dieser Prüfung

- `npm ci` konnte wegen DNS-Fehlern (`EAI_AGAIN`) beim Zugriff auf die npm-Registry nicht vollständig abgeschlossen werden.
- Der verfügbare TypeScript-Compiler wurde gestartet, brach jedoch wegen unvollständiger `@types`-Pakete ab. Dies belegt weder einen Quellcodefehler noch TypeScript-Fehlerfreiheit.
- Eine zusätzliche Syntax-/Transpile-Prüfung aller 13 TS-/TSX-Dateien lief ohne Syntaxdiagnosen durch. Diese Prüfung ersetzt keinen semantischen Typcheck.
- Vite war in den lokalen Abhängigkeiten nicht vorhanden. Der Produktionsbuild wurde nicht ausgeführt.
- Ein Browser-Smoke-Test, iPhone-/Safari-Test, echtes Offline-Verhalten, Screenreader- und WCAG-2.2-AA-Abnahme wurden in diesem Durchlauf nicht ausgeführt.
- Die IndexedDB-Fehlerbehandlung für `versionchange`/`blocked` wurde im Quellcode verbessert; dieser konkrete Browser-Eventpfad ist mangels ausführbarer Browser-/IndexedDB-Testumgebung noch nicht automatisiert getestet.
- Die automatisierte Qualitätsprüfung verifiziert Datenstruktur und ausgewählte formale Regeln. Sie kann weder alle Fakten unabhängig recherchieren noch semantische Eindeutigkeit, altersgerechte Didaktik oder die tatsächliche Belegkraft jeder Quelle vollständig beurteilen.

## 8. Priorisiertes Abschluss-Backlog

### P1 – Vor jeder öffentlichen Produktionsveröffentlichung

1. **Build-Gate schließen:** `npm ci`, `npm run typecheck` und `npm run build` in GitHub Actions erfolgreich ausführen.
2. **Inhalte freigeben:** Alle öffentlich ausgelieferten Aufgaben fachlich prüfen und nur freigegebene Datensätze mit `published` ausliefern. Falls Drafts im Quellrepository verbleiben sollen, muss vor dem Build ein geprüfter öffentlicher Content-Schnitt erzeugt und das Gate auf das tatsächlich ausgelieferte `dist/`-Artefakt ausgerichtet werden; Drafts dürfen nicht versehentlich im öffentlichen Precache landen.
3. **Geräte- und Offline-Abnahme:** Alle Hauptbereiche und Aufgabengruppen auf Desktop, Tablet, iPhone/Safari sowie nach Erst-Precache ohne Netz prüfen.
4. **WCAG-2.2-AA-Abnahme:** Tastatur, sichtbarer Fokus, Screenreader, Kontrast, Touch-Ziele, Dialoge und reduzierte Bewegung prüfen. In den Lernhistorie-/Reset-Dialogen sind initialer Fokus, Fokusbegrenzung, Escape-Verhalten und Fokus-Rückgabe derzeit nicht umgesetzt.

### P2 – Qualitätsoptimierung der Inhalte und Lernfunktionen

1. 140 kurze Antwortoptionen kontextbezogen redaktionell prüfen.
2. 19 Aufgaben ohne Fragezeichen auf klare Aufgabenformulierung prüfen.
3. Vier knappe Erklärungen und eine lange Fragestellung überarbeiten.
4. Natur & Umwelt: für 100 Aufgaben sinnvolle Hinweise ergänzen oder die Abwesenheit bewusst begründen.
5. Die 33 Denk-Ähnlichkeitspaare auf unterschiedliche Denkoperationen und Lernziele prüfen.
6. Lernstand-Export/Import und Wiederherstellung implementieren und testen.
7. Spaced Repetition mit nachvollziehbaren Intervallen und Fehler-/Hinweisgewichtung vervollständigen.

### P3 – Produktweiterentwicklung

1. Lernakademie mit echten, überprüften Lernsequenzen beginnen; Brandenburg als ersten Regionalfokus berücksichtigen.
2. Räumliches Denken um visuelle und interaktive Aufgaben erweitern.
3. Denkwerkstatt um adaptive Schwierigkeit und ein gestuftes Hinweissystem erweitern.
4. Update-Hinweise und kontrollierte Aktualisierung der PWA nutzerverständlich ausarbeiten.

## 9. Freigabeentscheidung

**RC10 ist für interne Tests und kontrollierte GitHub-Validierung geeignet. Keine Produktionsfreigabe.**

Die automatisierten Regressionen sind bestanden; das Content-Release-Gate blockiert erwartungsgemäß, weil 0 von 842 Aufgaben `published` sind. Build, Endgeräte, Offline-Verhalten, Barrierefreiheit und redaktionelle Veröffentlichung müssen vor einem öffentlichen Release abgeschlossen werden.
