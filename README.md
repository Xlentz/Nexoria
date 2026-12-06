# NEXORIA V0.9.6-RC9

**Projektstatus:** integrierter Release Candidate / Testversion  
**Technische Basis:** React 18 · TypeScript strict · Vite · PWA · lokale Speicherung  
**Hosting-Ziel:** GitHub Pages  
**Freigabe:** keine Produktionsfreigabe; technische Build- und Geräteabnahme noch offen

Nexoria ist eine modulare Wissens-, Lern- und Denkplattform. Die App läuft ohne Anmeldung und Backend im Browser. Profil- und Lerninformationen werden lokal auf dem jeweiligen Gerät gespeichert.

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
| Natur & Umwelt | 100 |
| Zahlen & Mathematik | 100 |
| Geschichte & Welt | 100 |
| Wissenschaft & Weltall | 100 |
| Technik & Digitales | 100 |
| Sport & Bewegung | 100 |
| Sprache & Kommunikation | 100 |
| **Gesamt** | **700** |

### Denkwerkstatt – RC9

| Denkbereich | Aufgaben |
|---|---:|
| Logik & Schlussfolgern | 30 |
| Muster & Reihen | 28 |
| Räumliches Denken | 28 |
| Strategie & Planung | 28 |
| Knobelaufgaben | 28 |
| **Gesamt** | **142** |

Alle 142 Denkaufgaben sind in die bestehende Denkseite eingebunden. Die App lädt die Aufgaben je Bereich aus den JSON-Dateien unter `public/content/logic/`, prüft die Datenstruktur, ordnet sie stabil von leicht nach schwer und unterstützt Single-Choice- sowie Freitextantworten. Hinweise, Erklärungen und das Speichern von Ergebnissen über die vorhandene lokale Lernpersistenz sind integriert.

Die Denkaufgaben tragen den Status `draft` und die Pilot-Zielgruppe Junior (8–10 Jahre). Der Status ist keine redaktionelle Freigabe. Die aktuelle Denkseite lässt `draft`- und `reviewed`-Aufgaben im kontrollierten Testbetrieb zu. Vor einer öffentlichen Produktionsfreigabe ist eine redaktionelle Freigabe erforderlich. Die Altersangabe ist in RC9 Aufgabenmetadatum und Anzeige, kein nutzerbezogener Zugriffsschutz.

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

### Zuletzt durchgeführte RC9-Prüfungen

| Prüfung | Ergebnis |
|---|---:|
| Python-Tests | 97/97 bestanden |
| Node-Tests | 21/21 bestanden |
| Content-Validierung | 842/842 Datensätze bestanden |
| TypeScript-Check | offen – lokale npm-Abhängigkeiten unvollständig |
| Vite-Produktionsbuild | offen – wegen fehlgeschlagener Abhängigkeitsinstallation nicht ausgeführt |
| iPhone-/Safari-/Offline-Abnahme | offen |

Die Abhängigkeitsinstallation (`npm ci`) konnte in der Erstellungsumgebung trotz Online-Versuch nicht abgeschlossen werden. Ein TypeScript-Fehler wurde daher nicht als Quellcodefehler diagnostiziert; die Prüfung war wegen fehlender Typ-Pakete nicht ausführbar. GitHub Actions führt die Installation und den vollständigen Build in einer frischen CI-Umgebung erneut aus.

## 5. GitHub

Das Repository enthält eine Validierungs-Workflow-Datei. Sie prüft Inhalte, Tests, TypeScript und Produktionsbuild, **deployt aber nicht automatisch**.

Für GitHub Pages:

1. Den Inhalt dieses Projektordners in das Repository hochladen (die Dateien direkt in den Repository-Root, nicht den übergeordneten ZIP-Ordner).
2. Den Push auf `main` abwarten und den Workflow unter **Actions** prüfen.
3. Erst nach erfolgreichem Build die GitHub-Pages-Bereitstellung konfigurieren bzw. ausführen.
4. Bei einem Project-Repository muss die Pages-Quelle auf den Build-Ordner `dist/` zeigen. `base: './'` ist bereits gesetzt.

Eine automatische Veröffentlichung ist in RC9 bewusst nicht aktiviert. Der Kandidat ist noch nicht technisch und auf Endgeräten abgenommen.

## 6. Vor einer Produktionsfreigabe

- `npm ci`, TypeScript-Check und Vite-Build in GitHub Actions erfolgreich
- Browser-Smoke-Test aller fünf Denkbereiche und sieben Wissenswelten
- iPhone/Safari-Test: Navigation, Aufgabenladen, Antwortprüfung, Hinweise und Lernpersistenz
- Offline-Test nach erstmaligem Laden, einschließlich Service Worker und aller Aufgaben-JSON-Dateien
- Prüfung der 33 im RC8-Audit ermittelten Ähnlichkeitspaare auf mögliche inhaltliche Überschneidungen
- Redaktionelle Freigabe der Denkaufgaben und der übrigen Inhalte gemäß jeweiligem Produktionsstatus

## 7. Datenschutz und Grenzen

Es gibt keine Anmeldung, kein Backend und keine Cloud-Synchronisierung. Profil- und Lerninformationen verbleiben lokal im Browser. Das Löschen von Browserdaten kann lokale Lernstände entfernen. Statische JSON-Inhalte sind bei einer öffentlichen Website öffentlich abrufbar; `draft` ist kein Zugriffsschutz.

## 8. Wichtiger Hinweis

Dieses Paket enthält den vollständigen Quellcode der React-/Vite-App. `index.html` ist kein eigenständiges HTML-Programm und kann nicht durch Doppelklick als vollständige App gestartet werden. Zum lokalen Betrieb sind `npm ci` und `npm run dev` erforderlich. `nexoria-shell-preview.html` ist lediglich eine ältere statische Vorschau und nicht die maßgebliche Anwendung.
