# Nexoria – Integrationsstatus V0.2.0

**Datum:** 03.12.2026  
**Basis:** App-Hülle V0.1.0, Nexoria Master-Revision V1.1, Content-Datenbasis V1.0, Pilot Natur & Umwelt V1.0

## Umgesetzt

- Wissensbereich ersetzt den bisherigen reinen Platzhalter durch eine Pilot-Kategorie-Karte.
- Pilotmodus über `?pilot=1` ergänzt; normale Navigation bleibt unverändert.
- Pilotaufgaben werden aus einer separaten statischen JSON-Datei geladen.
- Nur Aufgaben mit `status: draft` werden in dieser Vorschau geladen.
- Unterstützte Formate: Single Choice, Kurzantwort, Sortieren und Zuordnen.
- Rückmeldung, Erklärung und Quellenlinks werden nach der Antwort angezeigt.
- Ergebnisübersicht gilt nur für die aktuelle Sitzung; keine dauerhafte Lernstandsspeicherung.
- Schema, Kategorie-Registry, Validator, Tests und redaktionelle Dokumentation ins Projekt integriert.
- Service-Worker-Generator um Registry und Pilotdatei erweitert.
- GitHub Actions um Content-Validierung und Validator-Tests ergänzt.
- App-/Paketversion auf 0.2.0 angehoben.

## Prüfergebnisse

| Prüfung | Ergebnis |
|---|---|
| JSON-Schema und semantischer Validator | 20/20 Aufgaben bestanden |
| Validator-Unit-Tests | 8/8 bestanden |
| Pilot-QA | 20 Aufgaben bestanden |
| TypeScript-/TSX-Syntaxtranspilierung | 12 Dateien ohne Syntaxfehler |
| Temporärer TypeScript-Strukturcheck mit React-Shims | bestanden |
| Service-Worker-Generator Syntax | bestanden |
| ZIP-Integrität | bestanden |
| Vollständiger `npm ci` / Vite-Produktionsbuild | NICHT NACHGEWIESEN – Abhängigkeitsinstallation in der Erstellungsumgebung lief in einen Timeout |
| Echttest im Browser/iPhone | noch offen |

Der temporäre TypeScript-Strukturcheck ersetzt keinen vollständigen Typecheck mit den originalen React-/Vite-Typdefinitionen. Der Produktionsbuild muss deshalb nach dem Upload in GitHub Actions erfolgreich laufen, bevor die Version als deployfähig gilt.

## Bekannter redaktioneller Fund

In Aufgabe 02 wurde ein falscher Antwortschlüssel entdeckt und korrigiert. Die Korrektur wurde anschließend durch Pilot-QA und Schema-/Semantikprüfung geprüft. Eine unabhängige fachliche Zweitprüfung aller 20 Aufgaben bleibt offen.

## Bewusste Grenzen

- Die 20 Aufgaben bleiben `draft`.
- Die Pilotdatei liegt öffentlich im statischen `public/`-Verzeichnis. `draft` ist kein Zugriffsschutz.
- Es wird kein Lernfortschritt dauerhaft gespeichert.
- Weitere Wissenswelten, Denken und Lernen bleiben Platzhalter.
- Keine Änderung an der Hauptnavigation oder an Profil-/Speicherfunktionen.


## Nachtrag V0.2.1 – Single-Choice-Kennzeichnung

Die sichtbaren Antwortbuchstaben werden positionsbasiert als A, B, C, D erzeugt. Die stabilen Options-IDs bleiben alleinige Schlüssel für Auswahl und Auswertung. Content-Validierung: 20/20; Validator-Tests: 8/8. Ein vollständiger Vite-Build wurde in dieser Umgebung nicht ausgeführt, da `node_modules` nicht vorhanden sind.
