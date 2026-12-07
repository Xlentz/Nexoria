# NEXORIA V0.9.6-RC13

**Projektstatus:** Audit-Korrekturstand / Release Candidate  
**Technische Basis:** React 18 · TypeScript strict · Vite · PWA · lokale Speicherung  
**Hosting-Ziel:** GitHub Pages  
**Freigabe:** keine Produktionsfreigabe; Build-/CI- und Geräteabnahme noch offen

Nexoria ist eine modulare Wissens-, Lern- und Denkplattform. Die App läuft ohne Anmeldung und Backend im Browser. Profil- und Lerninformationen werden lokal auf dem jeweiligen Gerät gespeichert.

## RC13 – Externes Audit: Korrekturen und Freigabegrenze

- RC12 wurde anhand des externen Audits vom 07.12.2026 geprüft und punktuell korrigiert.
- Kritische Inhaltsfehler (Kloster-Lösungsschlüssel, offene Internetstandards) und weitere identifizierte Antwort-/Formulierungsprobleme wurden bearbeitet.
- Insgesamt 109 Inhaltsdatensätze wurden korrigiert; unveränderliche IDs blieben erhalten und jede betroffene `contentVersion` wurde erhöht.
- Die Runtime lädt ausschließlich Aufgaben mit `status: "published"`; fehlerhafte Einzelaufgaben werden übersprungen.
- Das Content-Audit ist abgeschlossen: 808 `reviewed`, 34 `retired`, 0 `draft`, 0 `published` (842 Datensätze).
- Die Lernbereiche zeigen deshalb aktuell keine produktiven Aufgaben. Das ist beabsichtigt und kein Ladefehler.
- Regressionstests nach Aktualisierung veralteter RC12/RC13-Statusannahmen: 119/119 Python-Tests und 24/24 Node-Tests bestanden; kanonische Content-Schema-Validierung: 842/842 bestanden.
- `npm ci`, vollständiger TypeScript-Check und Vite-Build sind in dieser Offline-Prüfumgebung nicht nachgewiesen. Der GitHub-CI-Workflow führt diese Prüfungen aus; ein grüner Lauf muss dort bestätigt werden.

Details: `NEXORIA-RC12-AUDIT-UMSETZUNG-RC13.md`, `RELEASE-NOTES-V0.9.6-RC13.md` und `docs/TECHNICAL-RELEASE-CHECK-2026-12-07.md`.

## 1. App-Struktur

Die Hauptnavigation enthält fünf Bereiche:

1. **Start** – Einstieg und Dashboard
2. **Wissen** – sieben Wissenswelten
3. **Denken** – fünf Denkbereiche
4. **Lernen** – Lernbereich
5. **Profil** – lokales Profil, Einstellungen und Lernübersicht

### Wissenswelten

| Wissenswelt | Aufgaben |
|---|---:|
| Natur & Umwelt | 98 |
| Zahlen & Mathematik | 100 |
| Geschichte & Welt | 100 |
| Wissenschaft & Weltall | 102 |
| Technik & Digitales | 100 |
| Sport & Bewegung | 100 |
| Sprache & Kommunikation | 100 |
| **Gesamt** | **700** |

### Denkwerkstatt – Aufgabenbestand

| Denkbereich | Aufgaben |
|---|---:|
| Logik & Schlussfolgern | 30 |
| Muster & Reihen | 28 |
| Räumliches Denken | 28 |
| Strategie & Planung | 28 |
| Knobelaufgaben | 28 |
| **Gesamt** | **142** |

Der Denkaufgabenbestand umfasst 142 Einträge in den fünf Denkbereichen. Die App lädt die JSON-Dateien aus `public/content/logic/` und berücksichtigt ausschließlich vollständig valide Aufgaben mit dem Status `published`. Derzeit ist keine Denkaufgabe veröffentlicht; die Kategorien zeigen daher einen gekennzeichneten Leerzustand. `draft` und `reviewed` werden nicht als produktive Aufgaben angezeigt. Aufgaben mit Status `retired` bleiben dauerhaft außerhalb der aktiven Auslieferung.

## 2. Technische Struktur

- `src/` – React-/TypeScript-Anwendung, Navigation, Seiten, Engine und lokale Speicherung
- `public/content/` – JSON-Inhalte und Kategorie-Registry
- `schemas/` – Content-Schemas
- `scripts/` – Content-Validierung, Qualitätsprüfungen und Service-Worker-Generator
- `tests/` – Python- und Node-Tests
- `.github/workflows/validate.yml` – CI-Prüfung bei Push, Pull Request und manuellem Start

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

`npm run build` führt zuerst den TypeScript-Check, danach den Vite-Produktionsbuild und zuletzt die Generierung von `dist/sw.js` aus. Das auszuliefernde Verzeichnis ist `dist/`.

### Zuletzt durchgeführte RC13-Prüfungen

| Prüfung | Ergebnis |
|---|---:|
| Python-Regressionstests | 119/119 bestanden |
| Node-Tests | 24/24 bestanden |
| Content-Schema-Validierung | bestanden – 842 Datensätze |
| Wissenswelt-Quality-Gates | 7/7 `PASS_WITH_EDITORIAL_REVIEW` – 2 redaktionelle Hinweise |
| Status-/Release-Gate | BLOCKED – 808 reviewed warten auf Veröffentlichung; 34 retired sind ausgenommen; 0 published |
| TypeScript-Check mit Projektabhängigkeiten | offen – npm-Abhängigkeiten konnten nicht installiert werden |
| Vite-Produktionsbuild | offen – Vite-Abhängigkeiten fehlen; Build nicht ausgeführt |
| Browser-/iPhone-/Safari-/Touch-/Offline-Abnahme | offen |

Der vollständige TypeScript-Check konnte nicht seriös bewertet werden, weil React-/Vite-Abhängigkeiten und Typdeklarationen in der Prüfungsumgebung nicht installiert sind. Das ist kein bestandener Check und auch kein belegter Quellcodefehler. Der CI-Workflow muss `npm ci`, Tests und Build erfolgreich ausführen, bevor der RC als technisch verifiziert gelten kann.

## 5. GitHub

Das Repository enthält eine Validierungs-Workflow-Datei. Sie prüft Inhalte, Tests, TypeScript und Produktionsbuild, **deployt aber nicht automatisch**.

Für GitHub Pages:

1. Den Inhalt dieses Projektordners in das Repository hochladen (die Dateien direkt in den Repository-Root, nicht den übergeordneten ZIP-Ordner).
2. Den Push auf `main` abwarten und den Workflow unter **Actions** prüfen.
3. Erst nach erfolgreichem Build die GitHub-Pages-Bereitstellung konfigurieren bzw. ausführen.
4. Bei einem Project-Repository muss die Pages-Quelle auf den Build-Ordner `dist/` zeigen. `base: './'` ist bereits gesetzt.

Eine automatische Veröffentlichung ist in RC13 bewusst nicht aktiviert. Der Kandidat ist noch nicht technisch und auf Endgeräten vollständig abgenommen. Der zusätzliche Befehl `npm run release:gate` prüft, ob alle aktiven Aufgaben (`reviewed`/`draft`) freigegeben sind. `retired`-Datensätze sind ordnungsgemäß ausgenommen. Der Gate blockiert aktuell: 808 aktive Aufgaben warten auf `published`; 34 sind `retired`, 0 sind veröffentlicht.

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

Dieses Paket enthält den vollständigen Quellcode der React-/Vite-App. `index.html` ist kein eigenständiges HTML-Programm und kann nicht durch Doppelklick als vollständige App gestartet werden. Zum lokalen Betrieb sind `npm ci` und `npm run dev` erforderlich. `docs/archive/previews/nexoria-shell-preview.html` ist lediglich eine ältere statische Vorschau und nicht die maßgebliche Anwendung.


## 9. Dokumentation und Prüfberichte

- `NEXORIA-RC12-AUDIT-UMSETZUNG-RC13.md` – aktueller Umsetzungsbericht zum RC12-Audit
- `RELEASE-NOTES-V0.9.6-RC13.md` – RC13-Änderungsübersicht
- `RELEASE-GATE-CHECKLIST.md` – Produktions-Checkliste
- `docs/verification/RC13/` – aktuelle Prüfprotokolle
- `SHA256-MANIFEST-RC13.json` – SHA-256-Prüfsummen des RC13-Paketinhalts (ohne das Manifest selbst)
- `docs/archive/` – historische Release-Notes, Audits und ältere Testberichte

RC13 ist eine Testversion. Die öffentliche Freigabe bleibt blockiert, bis Build, Content-Status, Geräte-/Offline- und Barrierefreiheitsabnahme abgeschlossen sind.
