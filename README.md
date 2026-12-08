# NEXORIA V0.9.6-RC13

**Projektstatus:** Audit-Korrekturstand / Release Candidate  
**Technische Basis:** React 18 · TypeScript strict · Vite · PWA · lokale Speicherung  
**Hosting-Ziel:** GitHub Pages  
**Freigabe:** RC13-Teststand; CI-Build und vollständige Geräteabnahme noch offen

Nexoria ist eine modulare Wissens-, Lern- und Denkplattform. Die App läuft ohne Anmeldung und Backend im Browser. Profil- und Lerninformationen werden lokal auf dem jeweiligen Gerät gespeichert.

## RC13 – Externes Audit: Korrekturen und Freigabegrenze

- RC12 wurde anhand des externen Audits vom 07.12.2026 geprüft und punktuell korrigiert.
- Kritische Inhaltsfehler (Kloster-Lösungsschlüssel, offene Internetstandards) und weitere identifizierte Antwort-/Formulierungsprobleme wurden bearbeitet.
- Insgesamt 109 Inhaltsdatensätze wurden korrigiert; unveränderliche IDs blieben erhalten und jede betroffene `contentVersion` wurde erhöht.
- Die Runtime lädt ausschließlich Aufgaben mit `status: "published"`; fehlerhafte Einzelaufgaben werden übersprungen.
- Das Content-Audit ist abgeschlossen: 808 `reviewed`, 34 `retired`, 0 `draft`, 0 `published` (842 Datensätze).
- Die Lernbereiche zeigen deshalb aktuell keine produktiven Aufgaben. Das ist beabsichtigt und kein Ladefehler.
- Regressionstests im aktuellen Paket: 119 Python-Tests und 31 Node-Tests bestanden. Zusätzlich prüft ein Node-Test alle relativen Imports unter `src/` auf tatsächlich vorhandene Dateien.
- `npm ci`, vollständiger TypeScript-Check und Vite-Build sind in dieser Arbeitsumgebung wegen eines Installations-Timeouts nicht nachgewiesen. Der GitHub-Actions-Workflow führt Installation, Tests und Build vor dem Deployment aus; ein grüner Lauf muss dort bestätigt werden.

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
- `.github/workflows/deploy-pages.yml` – Regressionstests, TypeScript-/Vite-Build und GitHub-Pages-Deployment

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
| Node-Tests | 31/31 bestanden |
| Content-Schema-Validierung | bestanden – 842 Datensätze |
| Wissenswelt-Quality-Gates | 7/7 `PASS_WITH_EDITORIAL_REVIEW` – 2 redaktionelle Hinweise |
| Status-/Release-Gate | BLOCKED – 808 reviewed warten auf Veröffentlichung; 34 retired sind ausgenommen; 0 published |
| TypeScript-Check mit Projektabhängigkeiten | offen – npm-Abhängigkeiten konnten nicht installiert werden |
| Vite-Produktionsbuild | offen – Vite-Abhängigkeiten fehlen; Build nicht ausgeführt |
| Browser-/iPhone-/Safari-/Touch-/Offline-Abnahme | offen |

Der vollständige TypeScript-Check konnte nicht seriös bewertet werden, weil React-/Vite-Abhängigkeiten und Typdeklarationen in der Prüfungsumgebung nicht installiert sind. Das ist kein bestandener Check und auch kein belegter Quellcodefehler. Der CI-Workflow muss `npm ci`, Tests und Build erfolgreich ausführen, bevor der RC als technisch verifiziert gelten kann.

## 5. GitHub Pages und Deployment

Der aktive Workflow liegt unter `.github/workflows/deploy-pages.yml`. Bei Push auf `main` oder manuellem Start führt er Python- und Node-Regressionstests, `npm ci`, TypeScript und Vite-Build aus und veröffentlicht danach `dist/` über GitHub Pages.

Im normalen Deployment bleiben ausschließlich Aufgaben mit Status `published` öffentlich. Nicht veröffentlichte Aufgaben werden aus der Deployment-Kopie entfernt; die Quelldaten im Repository bleiben unverändert. Da aktuell 0 Aufgaben `published` sind, wird im normalen Modus nur die App-Shell ohne Aufgaben veröffentlicht.

Für eine zeitlich begrenzte iPhone-Abnahme kann der Workflow manuell gestartet und `include_test_content = true` gesetzt werden. Dann werden genau zehn separat gekennzeichnete `[TEST]`-Aufgaben aus `test-content/` in die Deployment-Kopie übernommen. Nach der Abnahme muss ein weiterer Workflow-Lauf mit `include_test_content = false` erfolgen. Details stehen in `README-VOLLAUSTAUSCH-RC13.md` und `README-TESTCONTENT-RC13.md`.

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
