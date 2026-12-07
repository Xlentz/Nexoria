# Nexoria V0.9.6-RC12 → RC13 – Audit-Umsetzungsbericht

**Auditbasis:** `Nexoria V0.9.6-RC12 – Auditprotokoll.md`  
**Bearbeitungsstand:** 07.12.2026  
**Quellbasis:** bereitgestelltes RC12-GitHub-Paket  
**Ergebnis:** Korrekturstand RC13; ausdrücklich **keine Produktionsfreigabe**

## 1. Ergebnis

Die im Audit als kritisch eingestuften Inhalts- und Laufzeitfehler wurden im Quellstand bearbeitet. Zusätzlich wurden mehrere mittlere Fehler in Navigation, Antwortfeedback, Lernpriorisierung, Speicher-Fehlerbehandlung, Hinweisen und Cache-Verhalten korrigiert.

Bei 109 aktiven Wissens- und Denkaufgaben wurden inhaltliche oder normalisierungsbezogene Änderungen vorgenommen. Die betroffenen Datensätze behielten ihre unveränderlichen IDs; `contentVersion` wurde jeweils gegenüber RC12 um genau eine Stufe erhöht. Die unveränderten Import-Batchdateien blieben unangetastet; die ursprüngliche Sprach-Baseline liegt für Provenienztests unter `docs/archive/source-baselines/`.

**Der redaktionelle Freigabestand wurde nicht verändert:** 842 Datensätze insgesamt, davon 742 `draft`, 100 `reviewed` und 0 `published`. Die Anwendung zeigt ausschließlich valide `published`-Aufgaben. Die Lernbereiche sind daher aktuell leer. Das ist die beabsichtigte Wirkung der Freigabegrenze und kein Grund, Entwürfe künstlich hochzustufen.

## 2. Schwere Befunde S1–S6

| ID | Befund | Umsetzung | Status |
|---|---|---|---|
| S1 | Falscher Lösungsschlüssel bei mittelalterlichen Klöstern | Richtige Option auf `a` geändert; Erklärung und Antwort stimmen überein. | **Behoben** |
| S2 | Frage zu offenen Internetstandards passte nicht zu den Optionen | Frage und vier Antwortoptionen auf Interoperabilität offener Standards ausgerichtet. | **Behoben** |
| S3 | Denkseite verwarf `published` | Runtime-Validierung akzeptiert `published`; `draft`, `reviewed` und `retired` werden nicht angezeigt. Ungültige Einzelzeilen werden übersprungen. | **Behoben** |
| S4 | Skip-Link leitete über `hashchange` auf Start um | Skip-Link verhindert die Hash-Navigation und fokussiert/scrollt direkt zum Hauptinhalt. | **Codekorrektur umgesetzt; Tastaturtest am Gerät offen** |
| S5 | Wissensmodus-Query blieb nach Navigation erhalten | Verlassen des Lernmodus und Wechsel über die Hauptnavigation entfernen `world`-/`repeat`-Parameter; die Wissensseite wird mit sauberem Zustand neu aufgebaut. | **Codekorrektur umgesetzt; Browserpfadtest offen** |
| S6 | Kein erfolgreicher `npm ci`-/TypeScript-/Vite-Build nachgewiesen | Lockfile ist vorhanden und auf RC13 synchronisiert; CI-Workflow führt `npm ci`, Tests und Build aus. Lokaler Erfolg ließ sich offline ohne installierte React-/Vite-Abhängigkeiten nicht nachweisen. | **Offen bis grüner CI-Lauf** |

## 3. Mittlere und kleinere Technikbefunde

| ID | Umsetzung | Status / Einschränkung |
|---|---|---|
| K1 | Wissensaufgaben werden nach der initialen Lernpriorisierung sequenziell abgearbeitet; die Restliste wird nicht nach jeder Antwort neu sortiert. | **Behoben** |
| K2 | Profilhistorie ordnet Ergebnisse über `categoryId` statt `competenceId` einem Lernbereich zu. | **Behoben** |
| K3 | Inhalts-JSON wird im Service Worker network-first geladen; offline greift der letzte Cache. Fehlende Inhalte liefern HTTP 503 statt einer synthetisch leeren Aufgabenliste. | **Codekorrektur umgesetzt; Update/Offline-Test offen** |
| K4 | Veraltete `public/sw.js`-Platzhalterdatei durch den RC13-Generatorstand ersetzt; Generator schreibt nun `public/sw.js` und `dist/sw.js`, umfasst sieben Wissenswelten und fünf Denkbereiche. | **Behoben im Quellstand; Build-Artefakt noch CI-seitig zu prüfen** |
| K5 | Wissens- und Denkseiten filtern ungültige bzw. nicht freigegebene Einzeldatensätze heraus, statt deshalb das gesamte Paket zu verwerfen. | **Behoben** |
| K6 | Lernspeicherwarnungen werden beim Wechsel zur nächsten Aufgabe bzw. beim Verlassen des Lernmodus zurückgesetzt. | **Behoben** |
| K7 | Gesamt-Reset versucht Lernspeicher und Profil unabhängig voneinander zurückzusetzen. Ein Fehler im IndexedDB-Reset verhindert den Profil-Reset nicht mehr; ein Teilfehler wird gemeldet. | **Teilweise behoben; blockierter IndexedDB-Fall am Gerät noch zu testen** |
| K8 | Falsche Single-Choice-Auswahl wird markiert; bei falschen Kurzantwort-, Reihenfolge- und Zuordnungsaufgaben wird die erwartete Lösung angezeigt. | **Behoben** |
| K9 | Wissenshinweise werden stufenweise eingeblendet und nur beim tatsächlichen Anzeigen gezählt. | **Behoben im UI-Verhalten; vollständige redaktionelle Hint-Prüfung bleibt offen** |
| K10 | Dialoge unterstützen Escape, Fokusbindung und Fokuswiederherstellung. | **Teilweise behoben; Pfeiltasten-Reorder und Touch-Drag müssen real auf Geräten geprüft werden** |
| K11 | Online-Status, Bereichszähler, Navigations-Landmarke und Wissens-Fortschrittsbalken korrigiert; React-Error-Boundary ergänzt; Profilhistorie repariert. | **Weitgehend behoben. Der historische Storage-Key `nexoria.profile.v1` bei Schema-Version 4 bleibt aus Migrationsgründen unverändert und ist gesondert zu harmonisieren.** |

## 4. Inhaltskorrekturen K12–K18 und ausgewählte Qualitätsbefunde

- **K12:** Erklärung zum Gerade/Ungerade-Wechselmuster fachlich korrigiert.
- **K13:** Hinweise zu „heavy rain“, Stoke Mandeville und stumpfen Winkeln entschärft, sodass sie die Antwort nicht vorwegnehmen.
- **K14:** Antwortvarianten für die konkret benannten Zahlen-, Einheiten-, Bruch-, Wissenschafts-, Satzzeichen- und Trennzeichenfälle ergänzt. Für alle 63 Kurzantwort-Aufgaben im Denkbereich wurde `collapse-whitespace` ergänzt. Der Eingabe-Platzhalter ist nicht mehr auf „1–2 Wörter“ festgelegt.
- **K15:** Formulierungen zu Insektengruppen, Buswartezeit, Flussüberquerung, Spiegelachse, Schrittregel und Kartenzutritt präzisiert. Bei der Kartentask wird nun tatsächliches Betreten statt bloßer Zutrittsberechtigung vorausgesetzt.
- **K16:** In den identifizierten Natur- und Geschichtsfragen – einschließlich der Maya-Aufgabe – wurden Quellenbezüge aus der Fragestellung entfernt und durch Fragen zum Sachverhalt ersetzt. Die Quellenangaben bleiben in den Quellenfeldern erhalten.
- **K17:** Offensichtlich künstliche englische Distraktoren wurden durch plausible, tatsächlich existierende Wortformen ersetzt.
- **K18:** Die Haiti-Frage fragt jetzt nach der Person, die 1804 die Unabhängigkeit erklärte und erster Herrscher wurde; der mehrdeutige Toussaint-Louverture-Distraktor wurde entfernt.
- **Antwortpositionen:** Denkaufgaben mischen Single-Choice-Optionen nun zur Laufzeit. Wissensoptionen wurden bereits gemischt. Das reduziert das Positionsmuster; die richtige Antwortlänge ist damit noch nicht automatisch angeglichen.
- **Schwierigkeit/Zielgruppe:** ausgewählte komplexe Denkaufgaben wurden höher eingestuft bzw. altersbezogen angepasst. Eine vollständige Neukalibrierung aller 142 Denkaufgaben ist noch nicht abgeschlossen.
- **Externe Quellen:** Quellenlinks sind jetzt ausdrücklich als externe Websites gekennzeichnet und öffnen mit `noopener noreferrer`. Die 745 URLs wurden nicht live auf Erreichbarkeit oder Belegkraft geprüft.

## 5. Weitere Befunde, die noch offen sind

Die nachfolgenden Punkte sind keine stillschweigend erledigten Aufgaben. Sie bleiben als redaktioneller bzw. produktbezogener Folgeauftrag bestehen:

1. **Antwortlängen-Bias:** Distraktorlängen müssen über den gesamten Fragenbestand fachlich/redaktionell angeglichen werden. Das Mischen der Reihenfolge verhindert nur den Positions-Bias.
2. **Redundanzprüfung:** Ähnliche oder umgekehrt formulierte Fragen müssen kategorienübergreifend und sitzungsbezogen auf gegenseitige Lösungshinweise geprüft werden.
3. **Vollständige Schwierigkeit-/Alterskalibrierung:** Die Anpassungen betreffen ausgewählte Aufgaben; die vollständigen 842 Inhaltsdatensätze wurden nicht einzeln didaktisch neu eingestuft.
4. **Logik-Antwortmuster:** Häufigkeit und didaktischer Einsatz von „nicht bestimmbar“ bzw. „Widerspruch“ sind noch nicht über den Gesamtbestand neu ausbalanciert.
5. **Themenabgrenzung und Sprachredaktion:** Themenzuordnung, doppelte Anführungszeichen-Typografie und sprachliche Einheitlichkeit benötigen eine umfassende Redaktionsrunde.
6. **Review-Prozess:** Das Audit beanstandet fehlende dokumentierte menschliche Vier-Augen-Freigaben. Die Korrektur dieses Prozesses ist organisatorisch/redaktionell und nicht durch Code allein erledigt.
7. **Quellenprüfung:** Die tatsächliche Erreichbarkeit und Aussagekraft der Quellenlinks wurde nicht online überprüft.
8. **Öffentliche JSON-Dateien:** Ein Statusfeld ist kein Zugriffsschutz. Da Nexoria als statische GitHub-Pages-App betrieben wird, bleiben die JSON-Dateien öffentlich abrufbar, auch wenn die UI Entwürfe nicht anzeigt.
9. **Vollständige Accessibility-Abnahme:** Escape und Fokusbindung sind implementiert; WCAG-2.2-AA-Kontrast-, Screenreader-, Zoom- und reale Tastatur-/Touch-Prüfungen stehen noch aus.
10. **Wissenskatalog-Performance:** Die Wissensübersicht lädt weiterhin die Aufgabenpakete für ihre Zählwerte. Ein schlanker, separat versionierter Kategorie-/Aufgabenindex wurde nicht ergänzt.
11. **Denkwerkstatt-Personalisierung:** Der Denkmodus beginnt weiterhin am Anfang des gewählten Bereichs und verwendet noch keine Lernhistorie bzw. Schwierigkeitspräferenz zur individuellen Auswahl; eine gezielte Wiederholung falscher Denkaufgaben ist noch nicht umgesetzt.
12. **Typografie:** Die im Audit beanstandeten sehr kleinen Textgrößen wurden in dieser Korrekturrunde nicht global neu skaliert. Die Textgrößenoptionen ersetzen keine WCAG-/Lesbarkeitstests.
13. **Export/Import und Lernstandsschutz:** Ein Lernstands-Export/-Import und eine Wiederherstellungsfunktion sind weiterhin nicht Bestandteil des RC13-Korrekturpakets.
14. **Schema-Versionen:** Der Bestand enthält weiterhin gemischte `schemaVersion`-Stände (RC12-Audit: 600× 1.3 und 242× 1.4). Eine Datenmodellmigration wurde nicht stillschweigend mit der Fehlerkorrektur vermischt.
15. **UI-/E2E-Testautomatisierung:** Die neuen Regressionstests decken Daten und statische Codebedingungen ab. Browser-Smoke- und End-to-End-Tests fehlen weiterhin.

## 6. Verifikation im Bearbeitungsstand

| Prüfung | Ergebnis |
|---|---:|
| Python-Regressionstests | **119/119 bestanden** |
| Node-Tests | **24/24 bestanden** |
| Content-Schema-Validierung der sieben Wissenswelten und fünf Denkbereiche | **bestanden – 842 Datensätze** |
| Wissenswelt-Quality-Gates | **7/7 PASS_WITH_EDITORIAL_REVIEW; ein redaktioneller Hinweis** |
| Eindeutigkeit der Inhalts-IDs | **842 eindeutige IDs** |
| Service-Worker-Syntax (`node --check`) | **bestanden** |
| Service-Worker-Generator-Syntax (`node --check`) | **bestanden** |
| Statische Precache-Dateiprüfung | **22 Einträge; keine fehlenden statischen Dateien gefunden** |
| TypeScript-Check | **nicht nachgewiesen – Projektabhängigkeiten fehlen in der Offline-Umgebung** |
| Vite-Produktionsbuild | **nicht ausgeführt – `npm ci`/Abhängigkeitsinstallation nicht möglich** |
| Release-Gate | **BLOCKED – 742 draft, 100 reviewed, 0 published** |
| Browser-/iPhone-/Safari-/Touch-/Offline-/Update-Test | **nicht ausgeführt** |

Die bestandenen lokalen Tests ersetzen keinen vollständigen TypeScript-/Vite-Build und keine Geräteabnahme. Die Produktionsfreigabe bleibt blockiert, bis ein grüner GitHub-Actions-Lauf und die ausstehenden redaktionellen und gerätebezogenen Prüfungen dokumentiert sind.

## 7. Geänderte Artefakte und Versionsregeln

- Projektversion auf `0.9.6-rc.13` erhöht; `package-lock.json` synchronisiert.
- `contentVersion` bei 109 geänderten Inhaltsdatensätzen jeweils um 1 erhöht; keine Content-ID geändert.
- Service-Worker-Cache erhält die RC13-Version.
- Neuer Regressionstest `tests/test_rc13_audit_fixes.py` ergänzt.
- Historische Vorschau-Datei wird als Archivmaterial behandelt und nicht als Produktions-App.
- Alte Import-Batchquellen bleiben unverändert; Änderungen erfolgen in den aktiven produktiven `tasks.json`-Beständen.

**Abnahmeempfehlung:** RC13 als korrigierten Prüfstand übernehmen, nicht als öffentliche Produktionsfreigabe. Erst CI-Build, Geräte-/Offline-Tests und menschliche redaktionelle Freigaben durchführen; danach die noch offenen Inhaltsqualitätsfelder als separaten Arbeitsblock abarbeiten.
