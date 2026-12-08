# NEXORIA V0.9.6-RC13

**Projektstatus:** RC13 – veröffentlichter Inhaltsstand; Quellcodebestand aus dem aktuellen GitHub-Export
**Technische Basis:** React 18 · TypeScript strict · Vite · PWA · lokale Speicherung
**Hosting-Ziel:** GitHub Pages
**Freigabe:** RC13; 808 veröffentlichte Aufgaben im Runtime-Bestand

Nexoria ist eine modulare Wissens-, Lern- und Denkplattform. Die App läuft ohne Anmeldung und Backend im Browser. Profil- und Lerninformationen werden lokal auf dem jeweiligen Gerät gespeichert.

## RC13 – Auditkorrekturen und aktueller Veröffentlichungsstand

- RC12 wurde anhand des externen Audits vom 07.12.2026 geprüft und punktuell korrigiert.
- Kritische Inhaltsfehler (Kloster-Lösungsschlüssel, offene Internetstandards) und weitere identifizierte Antwort-/Formulierungsprobleme wurden bearbeitet.
- Insgesamt 109 Inhaltsdatensätze wurden korrigiert; unveränderliche IDs blieben erhalten und jede betroffene `contentVersion` wurde erhöht.
- Die Runtime lädt ausschließlich Aufgaben mit `status: "published"`; fehlerhafte Einzelaufgaben werden übersprungen.
- Der redaktionelle Quellbestand unter `content/` umfasst 842 Datensätze: 808 `reviewed` und 34 `retired`. Diese redaktionellen Statuswerte werden durch die technische Bereinigung nicht verändert.
- Der Runtime-Bestand unter `public/content/` enthält 808 ausdrücklich `published` markierte Aufgaben und 34 `retired`-Datensätze. Der Deployment-Sanitizer entfernt alle nicht veröffentlichten Datensätze sowie redaktionelle Batch-Arbeitsordner aus dem öffentlichen Build.
- Temporäre technische Testaufgaben und der dazugehörige URL-Testmodus wurden aus dem Repository entfernt. Die regulären automatisierten Regressionstests bleiben als Entwicklungswerkzeuge erhalten.

Details: `NEXORIA-RC12-AUDIT-UMSETZUNG-RC13.md`, `RELEASE-NOTES-V0.9.6-RC13.md` und `docs/TECHNICAL-RELEASE-CHECK-2026-12-07.md`.

## 1. App-Struktur

Die Hauptnavigation enthält fünf Bereiche:

1. **Start** – Einstieg und Dashboard
2. **Wissen** – sieben Wissenswelten
3. **Denken** – fünf Denkbereiche
4. **Lernen** – Lernbereich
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

### Zuletzt durchgeführte RC13-Prüfungen

| Prüfung | Ergebnis |
|---|---:|
| Python-Regressionstests | 119/119 bestanden |
| Node-Tests | 28/28 bestanden |
| Content-Schema-Validierung | bestanden – 842 Datensätze |
| Wissenswelt-Quality-Gates | 7/7 `PASS_WITH_EDITORIAL_REVIEW` – 2 redaktionelle Hinweise |
| Runtime-Bestand | 808 veröffentlichte Aufgaben; 34 ausgemusterte Datensätze |
| TypeScript-Check mit Projektabhängigkeiten | offen – npm-Abhängigkeiten konnten nicht installiert werden |
| Vite-Produktionsbuild | offen – Vite-Abhängigkeiten fehlen; Build nicht ausgeführt |
| Browser-/iPhone-/Safari-/Touch-/Offline-Abnahme | offen |

Die vollständige technische Build-Verifikation erfolgt durch den GitHub-Actions-Lauf. Der aktuelle automatisierte Testlauf in dieser Bereinigung war erfolgreich: 119 Python- und 28 Node-Tests bestanden. Die Regressionstests im Ordner `tests/` können lokal mit `npm test` erneut ausgeführt werden.

## 5. GitHub Pages und Deployment

Der aktive Workflow liegt unter `.github/workflows/deploy-pages.yml`. Bei Push auf `main` oder manuellem Start installiert er die npm-Abhängigkeiten, erstellt den TypeScript-/Vite-Build, bereinigt die Deployment-Kopie und veröffentlicht anschließend `dist/` über GitHub Pages. Die allgemeinen Regressionstests können unabhängig davon lokal mit `npm test` ausgeführt werden.

Der Sanitizer lässt ausschließlich Aufgaben mit Status `published` im öffentlichen Build. `reviewed`, `draft` und `retired` werden nicht ausgeliefert. Redaktionelle Quelldaten und Batch-Arbeitsordner bleiben im Repository erhalten. Einen temporären Aufgaben-Testmodus oder synthetische Testaufgaben gibt es nicht mehr.

## 6. Vor einer Produktionsfreigabe

- `npm ci`, TypeScript-Check und Vite-Build in GitHub Actions erfolgreich
- Browser-Smoke-Test aller fünf Denkbereiche und sieben Wissenswelten
- iPhone/Safari-Test: Navigation, Aufgabenladen, Antwortprüfung, Hinweise und Lernpersistenz
- Offline-Test nach erstmaligem Laden, einschließlich Service Worker und aller Aufgaben-JSON-Dateien
- Vollständige redaktionelle Prüfung der Aufgaben auf Antwortlängen-Bias, Redundanz, Schwierigkeit und Zielgruppenangemessenheit
- Quellenlinks auf Erreichbarkeit und inhaltliche Belegkraft prüfen
- Redaktionelle Freigabe der Denkaufgaben und der übrigen Inhalte gemäß jeweiligem Produktionsstatus

## 7. Datenschutz und Grenzen

Es gibt keine Anmeldung, kein Backend und keine Cloud-Synchronisierung. Profil- und Lerninformationen verbleiben lokal im Browser. Das Löschen von Browserdaten kann lokale Lernstände entfernen. Statische JSON-Inhalte sind bei einer öffentlichen Website öffentlich abrufbar; `draft` ist kein Zugriffsschutz. Die Oberfläche blendet nicht veröffentlichte Inhalte aus, die Dateien selbst bleiben aber über direkte URLs abrufbar.

## 8. Wichtiger Hinweis

Dieses Paket enthält den vollständigen Quellcode der React-/Vite-App. `index.html` bindet den tatsächlichen TypeScript-Einstieg `src/main.tsx` ein; Vite erstellt daraus beim Build die gebündelte App. `index.html` ist kein eigenständiges HTML-Programm und kann nicht durch Doppelklick als vollständige App gestartet werden. Zum lokalen Betrieb sind `npm ci` und `npm run dev` erforderlich. `docs/archive/previews/nexoria-shell-preview.html` ist lediglich eine ältere statische Vorschau und nicht die maßgebliche Anwendung.


## 9. Dokumentation und Prüfberichte

- `NEXORIA-RC12-AUDIT-UMSETZUNG-RC13.md` – aktueller Umsetzungsbericht zum RC12-Audit
- `RELEASE-NOTES-V0.9.6-RC13.md` – RC13-Änderungsübersicht
- `RELEASE-GATE-CHECKLIST.md` – Produktions-Checkliste
- `docs/verification/RC13/` – aktuelle Prüfprotokolle
- `SHA256-MANIFEST-RC13.json` – SHA-256-Prüfsummen des RC13-Paketinhalts (ohne das Manifest selbst)
- `docs/archive/` – historische Release-Notes, Audits und ältere Testberichte

RC13 bleibt ein Release Candidate. Der Build muss nach dem Repository-Austausch in GitHub Actions erfolgreich bestätigt werden. Die redaktionelle Freigabe der Lerninhalte sowie die vollständige Geräte-, Offline- und Barrierefreiheitsabnahme bleiben davon getrennte Prüfpunkte.
