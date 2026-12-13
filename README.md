# NEXORIA V0.9.6-RC31

**Projektstatus:** RC31 – Kurzanleitung „Auf den Home-Bildschirm“
**Technische Basis:** React 18 · TypeScript strict · Vite · PWA · lokale Speicherung
**Hosting-Ziel:** GitHub Pages
**Freigabe:** RC31; 1011 veröffentlichte, redaktionell geprüfte Aufgaben im Runtime-Bestand (808 Wissen/Denken, 203 Lernen)

Nexoria ist eine modulare Wissens-, Lern- und Denkplattform. Die App läuft ohne Anmeldung und Backend im Browser. Profil- und Lerninformationen werden lokal auf dem jeweiligen Gerät gespeichert.

## RC31 – Auf den Home-Bildschirm

- Im Profil gibt es unter „Nexoria teilen“ den Abschnitt „Auf den Home-Bildschirm“: eine Kurzanleitung passend zum Gerät (iPhone/iPad, Android, Computer), die anderen Geräte aufklappbar. Wo der Browser die Installation selbst anbietet (Chrome, Edge), gibt es den Knopf „Jetzt installieren“.
- Auf der Startseite steht unter „Nexoria teilen“ der aufklappbare Hinweis „Als App auf den Home-Bildschirm“.
- Läuft Nexoria schon vom Home-Bildschirm, entfällt der Hinweis auf der Startseite; das Profil meldet „bereits als App“.
- Die Nummer RC30 wird nicht verwendet (zurückgezogenes Release).

Details: `RELEASE-NOTES-V0.9.6-RC31.md`.

## RC29 – Nexoria teilen

- Im Profil gibt es den Abschnitt „Nexoria teilen“: Er zeigt den Link zur App, „Link teilen“ öffnet das Teilen-Menü des Geräts (Nachrichten, WhatsApp, Mail …), „Link kopieren“ legt ihn in die Zwischenablage. Auf der Startseite gibt es dazu den Knopf „Nexoria teilen“.
- Geteilt wird immer die Startadresse der App, ohne Unterseite oder Lernstand.

Details: `RELEASE-NOTES-V0.9.6-RC29.md`.

## RC28 – Denkraum: Weitermachen statt von vorne

- Nach jeder Antwort speichert die Denkwerkstatt den Fortschritt im Denkbereich (`nexoria.denken.v1`). Wer die App schließt, macht später bei der nächsten Aufgabe weiter, mit den bisher richtigen Antworten.
- Übersicht: „Weiter bei Aufgabe 7 von 30“ auf der Karte. Bereichsseite: „Weitermachen bei Aufgabe 7“ oder „Von vorne beginnen“. „Runde beenden“ heißt jetzt „Unterbrechen“; der Fortschritt bleibt.
- „Weitermachen“ auf der Startseite öffnet den zuletzt genutzten Denkbereich direkt. Nach dem letzten Rätsel oder mit „Alles zurücksetzen“ wird der Fortschritt gelöscht.

Details: `RELEASE-NOTES-V0.9.6-RC28.md`.

## RC27 – Kurze Eintippantworten, Antwortfeld im Denkraum

- Eintippaufgaben haben jetzt immer eine Lösung aus höchstens zwei Wörtern. Vier Denkraum-Aufgaben hatten längere Lösungen: L10 „Der rote Ball“, L22 „Der verschwundene Keks“ und K10 „Vier Streichholzhaufen“ sind jetzt Auswahlaufgaben, S16 „Vorrat für mehrere Runden“ fragt nur noch nach dem Rest. Ein Test prüft die Regel für alle Aufgaben.
- Das Antwortfeld im Denkraum sieht aus wie in Wissen und Lernen: Beschriftung „Deine Antwort“ darüber, Platzhalter „Antwort eingeben …“.

Details: `RELEASE-NOTES-V0.9.6-RC27.md`.

## RC26 – Startseite, Profil und Update-Suche

- **Startseite:** Begrüßung, „Weitermachen“ (offene Wiederholungen oder zuletzt bearbeiteter Bereich), drei Karten „Wissen entdecken“, „Denken trainieren“, „Für die Schule lernen“ mit Umfang und Fortschritt, kurzer Lernstand. Doppelter Profil-Button, große Logo-Karte und Lernhistorie sind entfernt.
- **Profil:** fünf Abschnitte – Über dich, Mein Lernstand (Wissen, Denken, Lernen aufklappbar; Lernhistorie), Einstellungen (Umschalter), App und Updates, Alles zurücksetzen.
- **Update-Suche:** Der Build schreibt `version.json`. Die App prüft beim Öffnen, beim Zurückkehren und alle 30 Minuten; „Nach Updates suchen“ im Profil prüft sofort und lädt eine neue Version. Hinweisleiste „Neue Version verfügbar“ und nach dem Laden „Nexoria ist aktualisiert“.

Details: `RELEASE-NOTES-V0.9.6-RC26.md`.

## RC25 – Deutsch Klasse 4: Die vier Fälle und Satzglieder

- **Die vier Fälle:** 7 Erklärkarten, 64 Übungen zu Nominativ, Genitiv, Dativ und Akkusativ mit den Fragen Wer oder was? Wessen? Wem? Wen oder was?
- **Satzglieder:** 6 Erklärkarten, 66 Übungen zu Umstellen, Subjekt, Prädikat (einteilig und mehrteilig), Satzkern und Satzergänzungen (Wem? Wen oder was? Wo? Wohin? Wann?).
- Beide nach dem Rahmenlehrplan Berlin-Brandenburg (Niveaustufe C) und in den Begriffen des Schulbuchs; Deutsch hat jetzt drei Lerneinheiten.

Details: `RELEASE-NOTES-V0.9.6-RC25.md`.

## RC24 – Tab „Lernen“ nach Fächern gegliedert

- Der Tab „Lernen“ zeigt zuerst die Fächer. Ein Fach öffnet seine Lerneinheiten, gruppiert nach Klassenstufe; „Zurück zu Deutsch“ und „Zurück zu den Fächern“ führen zurück.
- Zwei Aufgaben, die nach dem Sprechverhalten einer fremden Person fragten („Jonas erzählt …“), arbeiten jetzt mit einem konkreten Satz, dessen Zeitform das Kind bestimmt.

Details: `RELEASE-NOTES-V0.9.6-RC24.md`.

## RC23 – Lerneinheit Zeitformen ausgebaut

- Rückmeldung aus dem iPhone-Test umgesetzt: 36 neue Übungen, vor allem zu Perfekt und Futur; insgesamt 73 Übungen (15 Präsens, 16 Präteritum, 19 Perfekt, 13 Futur, 10 zum Vergleich der Zeitformen).
- Jede Übungsrunde mischt alle Zeitformen. Die 5 Aufgaben zur reinen Reihenfolge („zuerst“, „zum Schluss“) sind ausgemustert, weil sie nicht zu den Verbformen passen.

Details: `RELEASE-NOTES-V0.9.6-RC23.md`.

## RC22 – Tab „Lernen“: Deutsch · Klasse 4 · Zeitformen

- Erste schulische Lerneinheit nach dem Rahmenlehrplan Berlin-Brandenburg (Teil C Deutsch, Niveaustufe C): 7 Erklärkarten und 42 Übungen zu Grundform und Personalform, Präsens, Präteritum, Perfekt, Futur und zeitlichen Abfolgen.
- Übungsrunden mit 10 Aufgaben, ungelöste zuerst; falsche Aufgaben direkt wiederholbar; eigener, lokaler Lernstand; offline nutzbar.
- Inhaltsschema 1.5 mit der Domain `learning`; Validierung, Produktions-Gate, Deployment und Service Worker berücksichtigen die Lerneinheiten.

Details: `RELEASE-NOTES-V0.9.6-RC22.md`.

## RC21 – Quellen nur noch intern

- Quellenlinks werden in der App nicht mehr angezeigt; das Feld `sources` bleibt als interner Rechercheleg in jeder Aufgabe und ist für neue Wissensaufgaben Pflicht.
- iPhone-Gerätetest (Safari, Home-Bildschirm-App, Offline) bestanden.

Details: `RELEASE-NOTES-V0.9.6-RC21.md`.

## RC20 – Befunde aus dem iPhone-Test

- Home-Bildschirm-App öffnete eine 404-Seite: Das Web-App-Manifest liegt jetzt wieder im Hauptverzeichnis, Startadresse und Icons stimmen.
- Das Lernziel erscheint erst nach dem Beantworten, weil es oft die Lösung verriet.

Details: `RELEASE-NOTES-V0.9.6-RC20.md`.

## RC19 – Tastaturbedienung, Fokus und Quellenangaben

- Fokus geht nach „Antwort prüfen“, „Nächste Aufgabe“ und beim Öffnen einer Wissenswelt nicht mehr verloren; Screenreader lesen die Rückmeldung direkt vor.
- 20 Quellenangaben „Fachquelle“ durch echte Titel ersetzt; 310 von 345 Quellenlinks bestätigt erreichbar.

Details: `RELEASE-NOTES-V0.9.6-RC19.md`.

## RC18 – Quellenlinks geprüft

- Alle 345 Quellen-URLs geprüft: 296 erreichbar, 49 wegen Bot-Schutz der Websites nicht automatisch prüfbar.
- 6 tote oder fehlerhafte Links in 16 Aufgaben ersetzt; jede neue Quelle abgerufen und inhaltlich abgeglichen.

Details: `RELEASE-NOTES-V0.9.6-RC18.md`.

## RC17 – Offene Punkte aus RC16

- Antwortlängen in 183 Auswahlaufgaben ausgeglichen: Die richtige Antwort ist nur noch in 22 % der Fälle die längste (vorher 44 %, Zufall ≈ 27 %).
- Geräte-Emulation (iPhone, iPad) und Offline-Test bestanden; automatische WCAG-2.2-AA-Prüfung: 0 Verstöße nach Kontrast- und Beschriftungskorrekturen.
- Quellenlinks konnten wegen der Netzwerkregeln der Cloud-Umgebung nicht geprüft werden (in RC18 nachgeholt).

Details: `RELEASE-NOTES-V0.9.6-RC17.md`.

## RC16 – Redaktionsprüfung und Redaktionsprozess

- Alle 808 veröffentlichten Aufgaben einzeln geprüft; 95 korrigiert, darunter 2 echte Lösungsfehler (Nebenwinkel-Aufgabe, 12-Münzen-Rätsel) und 13 Dubletten.
- Markierung „Vier-Augen-Prüfung ausstehend“ entfernt; es gibt keine nachgelagerte menschliche Freigabe mehr.
- Neue und geänderte Aufgaben werden bei der Erstellung von Claude geprüft (`docs/REDAKTIONSPROZESS.md`, `CLAUDE.md`); der Release-Gate lehnt offene oder unvollständige Prüfvermerke ab.
- Tab „Lernen“ wieder Platzhalter für eigenständige schulische Lernthemen.

Details: `RELEASE-NOTES-V0.9.6-RC16.md`.

## RC15 – Restliche Audit-Punkte

- Auswahlaufgaben: falsche Antworten in 98 Aufgaben neu formuliert, damit die richtige Antwort nicht mehr an der Länge erkennbar ist.
- Kurzantworten: toleranter Antwortvergleich (Artikel, Bindestriche, Umlaute, Zahlwörter) und 27 ergänzte Varianten.
- Sortieraufgaben starten nie gelöst; alle Zuordnungen haben mindestens 3 Paare.
- `content/` ist ein exakter Spiegel von `public/content/` (im Workflow geprüft).
- Wissen-Übersicht und Startseite lesen einen kleinen Build-Katalog; Inhalte werden nur bei Änderung neu übertragen.
- Denkwerkstatt mit „Runde beenden“, Hinweisverlauf und Rot-Markierung, Aufgabentitel in der Lernhistorie, Fehlerseite mit Navigation, kein dunkles Aufflackern im hellen Design.

Details: `RELEASE-NOTES-V0.9.6-RC15.md`.

## RC14 – Korrekturen aus dem Audit vom 08.12.2026

- Zwei veröffentlichte Aufgaben korrigiert: Mansa-Musa-Frage (Frage nach Jahr, Antworten waren Namen) und Gleichgewicht-Frage (Lösung stand in der Frage).
- Wiederholen-Zähler auf der Startseite zählt nur noch veröffentlichte Aufgaben.
- Wissenswelten starten auch ohne verfügbaren Lernspeicher (IndexedDB).
- Kein fälschlich leerer Aufgabenbereich mehr nach schnellem Wechsel zwischen Welten.
- GitHub-Workflow führt vor dem Build Content-Validierung, alle Tests und den Release-Gate aus.

Details und offene Punkte: `RELEASE-NOTES-V0.9.6-RC14.md`.

## RC13 – Auditkorrekturen und Veröffentlichungsstand

- RC12 wurde anhand des externen Audits vom 07.12.2026 geprüft und punktuell korrigiert.
- Kritische Inhaltsfehler (Kloster-Lösungsschlüssel, offene Internetstandards) und weitere identifizierte Antwort-/Formulierungsprobleme wurden bearbeitet.
- Insgesamt 109 Inhaltsdatensätze wurden korrigiert; unveränderliche IDs blieben erhalten und jede betroffene `contentVersion` wurde erhöht.
- Die Runtime lädt ausschließlich Aufgaben mit `status: "published"`; fehlerhafte Einzelaufgaben werden übersprungen.
- Seit RC15 ist `public/content/` der maßgebliche Inhaltsstand. `content/` ist ein exakter Spiegel ausgewählter Dateien daraus (`npm run sync:content`, Prüfung mit `npm run check:content-mirror`, auch im Workflow). Bis RC14 enthielt `content/` einen veralteten Stand mit Status `reviewed`.
- Der Runtime-Bestand unter `public/content/` enthält 808 ausdrücklich `published` markierte Aufgaben und 34 `retired`-Datensätze. Der Deployment-Sanitizer entfernt alle nicht veröffentlichten Datensätze sowie redaktionelle Batch-Arbeitsordner aus dem öffentlichen Build.
- Temporäre technische Testaufgaben und der dazugehörige URL-Testmodus wurden aus dem Repository entfernt. Die regulären automatisierten Regressionstests bleiben als Entwicklungswerkzeuge erhalten.

Details: `NEXORIA-RC12-AUDIT-UMSETZUNG-RC13.md`, `RELEASE-NOTES-V0.9.6-RC13.md` und `docs/TECHNICAL-RELEASE-CHECK-2026-12-07.md`.

## 1. App-Struktur

Die Hauptnavigation enthält fünf Bereiche:

1. **Start** – Einstieg und Dashboard
2. **Wissen** – sieben Wissenswelten
3. **Denken** – fünf Denkbereiche
4. **Lernen** – schulische Lerneinheiten nach dem Rahmenlehrplan Berlin-Brandenburg (Erklärung und Übungen)
5. **Profil** – lokales Profil, Einstellungen und Lernübersicht

### Wissenswelten

| Wissenswelt | Datensätze gesamt | Veröffentlicht |
|---|---:|---:|
| Natur & Umwelt | 98 | 88 |
| Zahlen & Mathematik | 100 | 100 |
| Geschichte & Welt | 100 | 99 |
| Wissenschaft & Weltall | 102 | 102 |
| Technik & Digitales | 100 | 91 |
| Sport & Bewegung | 100 | 94 |
| Sprache & Kommunikation | 100 | 97 |
| **Gesamt** | **700** | **671** |

### Denkwerkstatt – Aufgabenbestand

| Denkbereich | Datensätze gesamt | Veröffentlicht |
|---|---:|---:|
| Logik & Schlussfolgern | 30 | 30 |
| Muster & Reihen | 28 | 28 |
| Räumliches Denken | 28 | 27 |
| Strategie & Planung | 28 | 25 |
| Knobelaufgaben | 28 | 27 |
| **Gesamt** | **142** | **137** |

Der Denkaufgabenbestand umfasst 142 Einträge in den fünf Denkbereichen. Die App lädt die JSON-Dateien aus `public/content/logic/` und berücksichtigt ausschließlich vollständig valide Aufgaben mit dem Status `published`. Aktuell sind davon 137 Aufgaben veröffentlicht; fünf weitere Datensätze sind `retired` und bleiben außerhalb der aktiven Auslieferung. `draft` und `reviewed` werden nicht als produktive Aufgaben angezeigt.

### Lernen – schulische Lerneinheiten

| Lerneinheit | Grundlage | Erklärkarten | Übungen |
|---|---|---:|---:|
| Deutsch · Klasse 4 · Zeitformen des Verbs | Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C | 7 | 73 |
| Deutsch · Klasse 4 · Die vier Fälle | Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C | 7 | 64 |
| Deutsch · Klasse 4 · Satzglieder | Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C | 6 | 66 |

Die Lerneinheiten liegen in `public/content/learning/` (Verzeichnis `units.json`, je Einheit `unit.json` und `tasks.json` im Schema 1.5). Der Tab zeigt zuerst die Fächer, danach die Lerneinheiten des Fachs nach Klassenstufe. Die Einheiten sind unabhängig von Wissenswelten und Denkraum; der Lernstand wird getrennt im Browser gespeichert.

## 2. Technische Struktur

- `src/` – React-/TypeScript-Anwendung, Navigation, Seiten, Engine und lokale Speicherung
- `public/content/` – JSON-Inhalte und Kategorie-Registry
- `schemas/` – Content-Schemas
- `scripts/` – Content-Validierung, Qualitätsprüfungen und Service-Worker-Generator
- `tests/` – Python- und Node-Tests
- `.github/workflows/deploy-pages.yml` – TypeScript-/Vite-Build, Deployment-Bereinigung und GitHub-Pages-Deployment

Der Service-Worker-Generator nimmt die sieben Wissenswelten und fünf Denkaufgaben-Dateien in den Offline-Precache auf. Die Vite-Konfiguration verwendet relative Asset-Pfade (`base: './'`) für GitHub-Pages-Projektseiten.

## 3. Lokal starten

Voraussetzungen: Node.js 22 (oder kompatible aktuelle LTS-Version), npm und Python 3.12.

```bash
npm ci
python -m pip install -r requirements-content.txt
npm run dev
```

Vite zeigt anschließend die lokale Entwicklungsadresse an.

## 4. Prüfungen und Build

```bash
npm run validate:content
npm test
npm run typecheck
npm run build
npm run preview
```

`npm run build` führt zuerst den TypeScript-Check, danach den Vite-Produktionsbuild, die Deployment-Bereinigung und zuletzt die Generierung von `dist/sw.js` aus. Das auszuliefernde Verzeichnis ist `dist/`.

### Zuletzt durchgeführte Prüfungen (RC31)

| Prüfung | Ergebnis |
|---|---:|
| Python-Regressionstests | 201/201 bestanden |
| Node-Tests | 35/35 bestanden |
| Content-Schema-Validierung | bestanden – 1050 Datensätze |
| Quality-Gates Wissenswelten und Lerneinheiten | 10/10 `PASS_WITH_EDITORIAL_REVIEW`, 0 Blocker, 0 Hinweise |
| Runtime-Bestand | 1011 veröffentlichte Aufgaben; 39 ausgemusterte Datensätze |
| TypeScript-Check mit Projektabhängigkeiten | bestanden – 0 Fehler (`docs/verification/RC31/typecheck.txt`) |
| Vite-Produktionsbuild | bestanden (`docs/verification/RC31/build.txt`) |
| Spiegel `content/` = `public/content/` | bestanden |
| Produktions-Gate | PASS – published=1011, retired=39, alle Prüfvermerke vollständig |
| Geräte-Emulation iPhone/iPad, Offline (Chromium) | bestanden |
| WCAG-2.2-AA automatisch (axe-core) | 0 Verstöße |
| Tastatur- und Fokustest | bestanden – kein Fokusverlust |
| PWA-Manifest (Startadresse, Icons) | bestanden |
| Update-Ablauf (aktuell, Update laden, automatische Erkennung, offline) | bestanden in RC26 (`docs/verification/RC26/update-ablauf.txt`) |
| Denkraum: Antwortfeld und umgebaute Aufgaben | bestanden (`docs/verification/RC31/denkraum-antwortfeld.txt`) |
| Denkraum: Weitermachen nach dem Schließen | bestanden (`docs/verification/RC31/denkraum-weitermachen.txt`) |
| Nexoria teilen (Teilen-Menü und Kopieren) | bestanden (`docs/verification/RC31/teilen.txt`) |
| Home-Bildschirm-Anleitung (iPhone, Android mit Installationsangebot, Computer, bereits installiert) | bestanden (`docs/verification/RC31/installieren.txt`) |
| Tab „Lernen“ Ende-zu-Ende (Fächer, Fach mit 3 Einheiten, Erklärung, gemischte Runden, Wiederholung, Rückwege, offline) | bestanden – 302 Einzelprüfungen; alle 203 Übungen der drei Einheiten lösbar |
| Quellen | interner Rechercheleg, in der App nicht angezeigt (seit RC21) |
| GitHub-Actions-Lauf (RC18–RC29) | bestanden |
| iPhone mit Safari, Home-Bildschirm-App, Offline | bestanden (09.12.2026, RC20); Tab „Lernen“ online und offline bestanden (RC22) |
| Screenreader-Test (VoiceOver) | nicht vorgesehen; Fokussteuerung automatisch geprüft |

Die Regressionstests im Ordner `tests/` können lokal mit `npm test` erneut ausgeführt werden.

## 5. GitHub Pages und Deployment

Der aktive Workflow liegt unter `.github/workflows/deploy-pages.yml`. Bei Push auf `main` oder manuellem Start installiert er die npm-Abhängigkeiten, erstellt den TypeScript-/Vite-Build, bereinigt die Deployment-Kopie und veröffentlicht anschließend `dist/` über GitHub Pages. Die allgemeinen Regressionstests können unabhängig davon lokal mit `npm test` ausgeführt werden.

Der Sanitizer lässt ausschließlich Aufgaben mit Status `published` im öffentlichen Build. `reviewed`, `draft` und `retired` werden nicht ausgeliefert. Der Spiegel `content/` und die Batch-Arbeitsordner bleiben im Repository erhalten. Die Batch-Ordner sind historische Arbeitsstände und nicht mit dem aktuellen Bestand abgeglichen. Einen temporären Aufgaben-Testmodus oder synthetische Testaufgaben gibt es nicht mehr.

## 6. Vor einer Produktionsfreigabe

- `npm ci`, TypeScript-Check und Vite-Build in GitHub Actions erfolgreich (für RC18 bestätigt)
- Browser-Smoke-Test aller fünf Denkbereiche und sieben Wissenswelten
- iPhone/Safari-Test: Navigation, Aufgabenladen, Antwortprüfung, Hinweise und Lernpersistenz (für RC20 bestanden; nach größeren Oberflächenänderungen wiederholen)
- Offline-Test nach erstmaligem Laden, einschließlich Service Worker und aller Aufgaben-JSON-Dateien
- Redaktionelle Prüfung neuer Inhalte erfolgt bei der Erstellung durch Claude (`docs/REDAKTIONSPROZESS.md`); eine separate menschliche Freigabe ist nicht vorgesehen

## 7. Datenschutz und Grenzen

Es gibt keine Anmeldung, kein Backend und keine Cloud-Synchronisierung. Profil- und Lerninformationen verbleiben lokal im Browser. Das Löschen von Browserdaten kann lokale Lernstände entfernen. Statische JSON-Inhalte sind bei einer öffentlichen Website öffentlich abrufbar; `draft` ist kein Zugriffsschutz. Die Oberfläche blendet nicht veröffentlichte Inhalte aus, die Dateien selbst bleiben aber über direkte URLs abrufbar.

## 8. Wichtiger Hinweis

Dieses Paket enthält den vollständigen Quellcode der React-/Vite-App. `index.html` bindet den tatsächlichen TypeScript-Einstieg `src/main.tsx` ein; Vite erstellt daraus beim Build die gebündelte App. `index.html` ist kein eigenständiges HTML-Programm und kann nicht durch Doppelklick als vollständige App gestartet werden. Zum lokalen Betrieb sind `npm ci` und `npm run dev` erforderlich. `docs/archive/previews/nexoria-shell-preview.html` ist lediglich eine ältere statische Vorschau und nicht die maßgebliche Anwendung.


## 9. Dokumentation und Prüfberichte

- `RELEASE-NOTES-V0.9.6-RC31.md` – RC31-Änderungsübersicht (Auf den Home-Bildschirm)
- `RELEASE-NOTES-V0.9.6-RC29.md` – RC29-Änderungsübersicht (Nexoria teilen)
- `RELEASE-NOTES-V0.9.6-RC28.md` – RC28-Änderungsübersicht (Weitermachen im Denkraum)
- `RELEASE-NOTES-V0.9.6-RC27.md` – RC27-Änderungsübersicht (kurze Eintippantworten, Antwortfeld)
- `RELEASE-NOTES-V0.9.6-RC26.md` – RC26-Änderungsübersicht (Startseite, Profil, Update-Suche)
- `RELEASE-NOTES-V0.9.6-RC25.md` – RC25-Änderungsübersicht (Lerneinheiten Die vier Fälle und Satzglieder)
- `RELEASE-NOTES-V0.9.6-RC24.md` – RC24-Änderungsübersicht (Fächer im Tab „Lernen“, konkretere Aufgaben)
- `RELEASE-NOTES-V0.9.6-RC23.md` – RC23-Änderungsübersicht (Lerneinheit ausgebaut, gemischte Runden)
- `RELEASE-NOTES-V0.9.6-RC22.md` – RC22-Änderungsübersicht (Tab „Lernen“, Deutsch Klasse 4)
- `RELEASE-NOTES-V0.9.6-RC21.md` – RC21-Änderungsübersicht (Quellen nur intern)
- `RELEASE-NOTES-V0.9.6-RC20.md` – RC20-Änderungsübersicht (Home-Bildschirm-App, Lernziel)
- `RELEASE-NOTES-V0.9.6-RC19.md` – RC19-Änderungsübersicht (Tastatur, Fokus, Quellenangaben)
- `RELEASE-NOTES-V0.9.6-RC18.md` – RC18-Änderungsübersicht (Quellenlinks)
- `RELEASE-NOTES-V0.9.6-RC17.md` – RC17-Änderungsübersicht (Antwortlängen, Geräte-, Offline- und Barrierefreiheitstests)
- `RELEASE-NOTES-V0.9.6-RC16.md` – RC16-Änderungsübersicht (Redaktionsprüfung, Prozess, Lernen-Platzhalter)
- `docs/REDAKTIONSPROZESS.md` – verbindlicher Redaktionsprozess für Aufgaben
- `docs/ARBEITSSTAND.md` – aktueller Stand, offene Punkte und Ablauf für Erweiterungen (Einstieg für neue Sitzungen)
- `CLAUDE.md` – Arbeitsregeln für Claude in diesem Projekt
- `RELEASE-NOTES-V0.9.6-RC15.md` – RC15-Änderungsübersicht (restliche Audit-Punkte)
- `RELEASE-NOTES-V0.9.6-RC14.md` – RC14-Änderungsübersicht (Audit-Korrekturen vom 08.12.2026, offene Punkte)
- `NEXORIA-RC12-AUDIT-UMSETZUNG-RC13.md` – Umsetzungsbericht zum RC12-Audit
- `RELEASE-NOTES-V0.9.6-RC13.md` – RC13-Änderungsübersicht
- `RELEASE-GATE-CHECKLIST.md` – Produktions-Checkliste
- `docs/verification/RC31/` – aktuelle Prüfprotokolle und Testskripte (inkl. Tab „Lernen“, Tastatur-, PWA- und Quellenlink-Prüfung)
- `docs/verification/RC22/` – Prüfprotokolle RC22
- `docs/verification/RC21/` – Prüfprotokolle RC21
- `docs/verification/RC20/` – Prüfprotokolle RC20
- `docs/verification/RC19/` – Prüfprotokolle RC19
- `docs/verification/RC18/` – Prüfprotokolle RC18
- `docs/verification/RC17/` – Prüfprotokolle RC17
- `docs/verification/RC16/` – Prüfprotokolle RC16
- `docs/verification/RC15/` – Prüfprotokolle RC15
- `docs/verification/RC14/` – Prüfprotokolle RC14
- `docs/verification/RC13/` – Prüfprotokolle RC13
- `SHA256-MANIFEST-RC31.json` – SHA-256-Prüfsummen des RC31-Paketinhalts (ohne das Manifest selbst)
- `docs/archive/` – historische Release-Notes, Audits und ältere Testberichte

RC31 bleibt ein Release Candidate. TypeScript-Check und Vite-Build sind lokal nachgewiesen; der GitHub-Actions-Lauf war für RC18 bis RC29 erfolgreich, der Gerätetest auf dem iPhone ist bestanden. Alle Inhalte sind redaktionell durch Claude geprüft. Weitere Lerneinheiten folgen nach Vorgabe des Projektinhabers.
