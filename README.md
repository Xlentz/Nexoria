# NEXORIA V0.9.6-rc.5 – Zweiter Denkbereich integriert

**Basis:** Nexoria V0.9.5 (React 18, TypeScript, Vite)  
**Kandidat:** V0.9.6-rc.5  
**Neue Wissenswelt:** Sprache & Kommunikation  
**Content-Basis:** Sprache & Kommunikation V0.5.10, Schema 1.4  
**Freigabestatus:** Testpilot – Produktionsfreigabe ausstehend

Nexoria ist eine lokal im Browser laufende Lern- und Denkplattform. Profil und Lernhistorie werden lokal im Browser gespeichert. Es gibt keine Anmeldung, kein Backend und keine Cloud-Synchronisierung.

## Produktbereiche

- **Start** – Einstieg und Überblick
- **Wissen** – sieben Wissenswelten und ihre Aufgaben
- **Denken** – Logik- und Musteraufgaben
- **Lernen** – vorbereiteter Lernbereich
- **Profil** – lokales Profil, Darstellungs- und Schwierigkeitspräferenzen sowie Lernfortschritt und Lernhistorie

## Sieben integrierte Wissenswelten

| Wissenswelt | Aufgaben |
|---|---:|
| Natur & Umwelt | 100 |
| Zahlen & Mathematik | 100 |
| Geschichte & Welt | 100 |
| Wissenschaft & Weltall | 100 |
| Technik & Digitales | 100 |
| Sport & Bewegung | 100 |
| **Sprache & Kommunikation** | **100** |

Die neue Kategorie ist in der Wissenswelten-Auswahl genau einmal registriert. Die Aufgaben werden aus `public/content/knowledge/sprache-kommunikation/tasks.json` geladen. Die Kategorie erscheint außerdem im Profil-Lernstand, wird bei der globalen Wiederholung falsch beantworteter Aufgaben berücksichtigt und ist im Service-Worker-Precache für den Offline-Betrieb eingetragen.

### Sprache & Kommunikation – Aufgabenbestand

- 100 Aufgaben, Schema 1.4
- 100 Single-Choice-Aufgaben
- 16 Themenbereiche
- 66 referenzierte Kompetenzen
- 82 Quellen im Quellenregister und 104 Claim-Mappings
- Schwierigkeit: 59 leicht, 40 mittel, 1 schwer
- Alle 100 Aufgaben behalten unverändert den Status `draft`.

Die Aufgaben werden im Integrationskandidaten spielmechanisch geladen. `draft` ist dabei kein Zugriffsschutz und keine redaktionelle Freigabe. Die Inhalte sind für einen kontrollierten Pilotbetrieb vorgesehen. Bei einer öffentlichen statischen Veröffentlichung wären die JSON-Dateien öffentlich abrufbar.

### Alters- und Schwierigkeitslogik

Die App besitzt derzeit kein Altersprofil Junior/Senior/Experte. Die Altersprüfung V0.5.11 liegt deshalb als redaktionelle Referenz im Content-Ordner und wird nicht als Laufzeitfilter verwendet. Es werden keine Alterswerte in die Aufgaben hineingeschrieben und keine Schwierigkeitsstufen umetikettiert.

Die globale Präferenz **Leicht / Mittel / Schwer** priorisiert die Reihenfolge. Sie entfernt keine Aufgaben aus dem Pool. Bei Sprache & Kommunikation bleiben alle 100 Aufgaben verfügbar; die 41 Aufgaben mit mittlerer oder hoher Schwierigkeit bilden lediglich einen rechnerisch möglichen Challenge-Pool, keine separate Challenge-Oberfläche.

### Denkbereiche – RC5

| Denkbereich | Aufgaben | Status |
|---|---:|---|
| Logik & Schlussfolgern | 30 | Pilotbestand, `draft` |
| Muster & Reihen | 28 | Neuer Testpilot, `draft` |
| **Gesamt** | **58** | **Keine Produktionsfreigabe** |

„Muster & Reihen“ umfasst sieben interne Unterthemen: Zahlenfolgen, Buchstabenfolgen, Symbolreihen, geometrische Muster, Regelmäßigkeiten erkennen, Fehler im Muster finden und komplexe Musterregeln. Die Aufgaben werden in der bestehenden Denkseite über eine Bereichsauswahl geöffnet. Antwortprüfung und Lernspeicherung verwenden die vorhandene Denk-Engine. Der neue Aufgabenbestand ist im Service-Worker-Precache-Generator berücksichtigt.

## Lokal starten

Voraussetzungen: Node.js 20 oder neuer, npm und Python 3.12 oder neuer.

```bash
npm ci
npm run dev
```

Wissenswelten direkt öffnen:

```text
http://localhost:5173/#wissen
http://localhost:5173/?world=language-communication#wissen
```

## Qualitätsprüfungen und Build

```bash
python -m pip install -r requirements-content.txt
npm run validate:content
npm test
npm run typecheck
npm run build
npm run preview
```

`npm run build` führt den TypeScript-Check, den Vite-Produktionsbuild und die Generierung des Service Workers aus. `package.json` und `package-lock.json` führen dieselbe Version `0.9.6-rc.5`.

Die GitHub-Actions-Validierung prüft alle sieben Wissenswelten, führt die Tests aus und erstellt einen Produktionsbuild. Sie deployt nicht.

## Noch erforderliche Release-Prüfungen

Vor einer Produktionsfreigabe sind erforderlich:

1. `npm ci`, TypeScript-Check und Vite-Build in einer Umgebung mit funktionierendem npm-Zugriff
2. Browser-Smoke-Test der sieben Wissenswelten und beiden Denkbereiche
3. iPhone/Safari-Test: Navigation, Aufgabenanzeige, Antwortprüfung und Fortschritt
4. Offline-Test nach erstmaligem Laden einschließlich der Wissens- und Denkaufgaben
5. Persistenztest für Lernhistorie und globale Wiederholung
6. Redaktionelle Freigabe der 100 Aufgaben; bis dahin bleiben alle Aufgaben `draft`

## Daten und Datenschutz

Profil- und Lerninformationen werden lokal im jeweiligen Browser gespeichert. Es gibt keine Konten- oder Cloud-Synchronisierung. Die statischen Aufgaben-JSON-Dateien enthalten keine privaten Nutzerdaten. Das Löschen der Browserdaten kann lokale Lernstände entfernen.

## Hinweis zur ZIP-Nutzung

Dieses ZIP ist der vollständige **Quellcode-Stand** der React/Vite-App. `index.html` ist der Vite-Einstieg und kann nicht als einzelne lokale HTML-Datei durch Doppelklick ausgeführt werden. Zum Starten ist `npm ci` und anschließend `npm run dev` erforderlich. Für eine statische Bereitstellung wird zuerst `npm run build` ausgeführt; das auszuliefernde Verzeichnis ist dann `dist/`. `nexoria-shell-preview.html` ist lediglich eine ältere, statische Hüllen-Vorschau und nicht die vollständige interaktive App.
