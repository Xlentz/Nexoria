# Nexoria – Integration Pilot Natur & Umwelt V0.2.0

## Zweck

Diese Projektversion ergänzt die bestehende App-Hülle um eine ausdrücklich gekennzeichnete Pilotvorschau der Wissenswelt „Natur & Umwelt“. Die 20 Aufgaben bleiben im Status `draft`.

## Aufruf

- Normale App: `/#wissen` – zeigt die Wissenswelt-Kachel und den Hinweis zum Entwurfsstatus.
- Pilotvorschau: `/?pilot=1#wissen` – lädt die Pilotaufgaben aus der statischen JSON-Datei.

Der konkrete Projektpfad hängt vom Hosting ab. Bei GitHub Pages ist der bestehende Repository-Unterpfad beizubehalten.

## Datenpfade

- Aufgaben: `public/content/knowledge/natur-umwelt/pilot/pilot-natur-umwelt.json`
- Kategorien: `public/content/registry/category-registry.json`
- Schema: `schemas/content.schema.json`
- Validator: `scripts/validate_content.py`
- Validator-Tests: `tests/test_validator.py`
- Redaktionelle Dokumentation: `docs/content/`

## Unterstützte Interaktionen

- Single Choice: eine Antwort auswählen und prüfen.
- Kurzantwort: Texteingabe mit den im Datensatz definierten Normalisierungsregeln.
- Sortieren: Reihenfolge über barrierearme Auf-/Ab-Schaltflächen verändern.
- Zuordnen: jedem linken Element über ein Auswahlfeld genau ein rechtes Element zuordnen.

Nach der Antwort werden Richtig/Falsch-Rückmeldung, Erklärung und Quellenlinks angezeigt. Am Ende erscheint eine lokale Ergebnisübersicht.

## Bewusste Grenzen

- Es werden nur Datensätze mit `status: draft` in der Pilotvorschau geladen.
- Es erfolgt keine dauerhafte Speicherung von Antworten oder Lernfortschritt.
- Die Pilotdaten sind statische öffentliche Dateien. `draft` ist ein redaktioneller Status, kein Zugriffsschutz.
- Die übrigen Wissenswelten bleiben Platzhalter.
- Es wird keine Veröffentlichung der Aufgaben behauptet.

## Qualitätssicherung

Die JSON-Schema- und semantische Validatorprüfung ist auszuführen mit:

```bash
python scripts/validate_content.py public/content/knowledge/natur-umwelt/pilot/pilot-natur-umwelt.json
python -m unittest discover -s tests -v
```

Der Produktionsbuild ist mit `npm run build` zu prüfen. In der Erstellungsumgebung war die Installation der NPM-Abhängigkeiten nicht vollständig möglich; daher ist ein erfolgreicher Vite-/TypeScript-Build in dieser Umgebung noch nicht nachgewiesen.

## Redaktioneller Hinweis aus der Integrationsprüfung

Während der Integration wurde in Aufgabe 2 (Wildbiene/Bestäubung) ein falscher `correctOptionIds`-Eintrag entdeckt: Der Datensatz markierte die Aussage zur Nektarherstellung als richtig, während Erklärung und fachlich zutreffende Option die Pollenübertragung beschreiben. Der Antwortschlüssel wurde in der Pilot-Gesamtdatei auf die Bestäubungsoption korrigiert und danach erneut durch Schema- und Pilot-QA geprüft. Das ist ein Beispiel dafür, warum eine bestandene Schema-Validierung keine fachliche Antwortprüfung ersetzt.


## UI-Korrektur V0.2.1 – Antwortkennzeichnung

Bei Single-Choice-Aufgaben werden die sichtbaren Buchstaben A, B, C, D anhand der aktuellen Darstellungsposition vergeben. Die Antwortoptionen dürfen weiterhin in wechselnder Reihenfolge erscheinen. Für Auswahl, Auswertung und Korrekt-Markierung werden unverändert die stabilen Options-IDs verwendet. Damit bleibt die Anzeige alphabetisch, ohne die Antwortlogik zu verändern.
