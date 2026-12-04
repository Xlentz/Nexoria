# Nexoria – Alpha V0.6.3

Nexoria ist eine lokal im Browser laufende Lern- und Denkplattform. Diese Version ist ein **technischer Release-Kandidat (Alpha)**, keine öffentliche Produktionsfreigabe.

## Produktbereiche

- **Start** – Einstieg und Überblick
- **Wissen** – Wissenswelten und Themen; aktuell ist Natur & Umwelt als Pilot integriert
- **Denken** – vorbereitetes Modul für Logik- und Denkaufgaben
- **Lernen** – vorbereiteter Lernbereich
- **Profil** – lokales Profil, Darstellungs- und Schwierigkeitspräferenzen sowie Lernfortschritt/-verlauf

Die App verwendet React 18, TypeScript (strict) und Vite. Profil- und Lerninformationen werden lokal im Browser gespeichert. In dieser Version gibt es keine Anmeldung, kein Backend und keine Cloud-Synchronisierung.

## Pilot Natur & Umwelt

Der Pilot enthält 100 Aufgaben mit Single Choice, Kurzantwort, Zuordnung und Sortieren. Die adaptive Schwierigkeitssteuerung und die Aufgabenauswahl arbeiten themenbezogen. Aufgabenstatus und Lernereignisse sind lokal.

**Redaktioneller Status:** Die 100 Aufgaben sind weiterhin `draft`. Der automatisierte Validator und das Quality Gate prüfen Struktur und definierte Regeln; sie ersetzen keine vollständige Einzelprüfung aller Fakten, Quellenbelege, Didaktik und Dubletten. Nicht freigegebene Aufgaben sind kein veröffentlichter Produktionsinhalt.

Die Pilotdaten liegen im statischen Verzeichnis `public/` und sind bei einer GitHub-Pages-Veröffentlichung öffentlich abrufbar. `draft` ist kein Zugriffsschutz. Deshalb darf diese Alpha nur als ausdrücklich gekennzeichnete Testversion bereitgestellt werden.

## Lokal starten

Voraussetzungen: Node.js 22 (CI) bzw. Node.js 20 oder neuer und npm.

```bash
npm ci
npm run dev
```

Für die Pilotansicht:

```text
http://localhost:5173/?pilot=1#wissen
```

## Qualitätsprüfungen und Build

```bash
python -m pip install -r requirements-content.txt
python scripts/validate_content.py public/content/knowledge/natur-umwelt/pilot/pilot-natur-umwelt.json
python scripts/quality_gate.py public/content/knowledge/natur-umwelt/pilot/pilot-natur-umwelt.json
python -m unittest discover -s tests -p "test_*.py" -v
npm ci
npm test
npm run build
npm run preview
```

`npm run build` führt den TypeScript-Check, den Vite-Produktionsbuild und die Generierung des Service Workers aus. Der Service-Worker-Cache erhält die Version aus `package.json`; `package.json` und `package-lock.json` müssen deshalb dieselbe Version führen.

## GitHub Pages

Der Workflow `.github/workflows/deploy-pages.yml` führt Content-Validierung, Quality Gate, Python-Tests, Node-Tests und Produktionsbuild aus. Nur bei erfolgreichem Build wird das Artefakt an GitHub Pages übergeben.

Projekt-URL:

```text
https://xlentz.github.io/Nexoria/
```

Pilotansicht:

```text
https://xlentz.github.io/Nexoria/?pilot=1#wissen
```

Ein erfolgreicher CI-Lauf belegt den Build und die automatisierten Tests, nicht die redaktionelle Produktionsfreigabe oder den iPhone-Praxistest. Diese Freigabepunkte müssen separat dokumentiert werden.

## Daten und Datenschutz

Die Anwendung speichert Profil- und Lerninformationen lokal im jeweiligen Browser. Das Löschen der Browserdaten kann lokale Lernstände entfernen. Es gibt keine Konten- oder Cloud-Synchronisierung. Die statischen Aufgaben-JSON-Dateien sind bei Veröffentlichung öffentlich lesbar und dürfen keine privaten oder vertraulichen Daten enthalten.

## Release-Status V0.6.3-alpha

- Paket- und Lockfile-Version vereinheitlicht.
- Python-Testimport für lokale Ausführung und CI stabilisiert.
- GitHub-Actions-Workflow um Python-Setup, Quality Gate, vollständige Python-Tests sowie adaptive und Task-Selection-Tests ergänzt.
- Dokumentation auf den tatsächlichen Alpha-/Pilotstatus aktualisiert.
- **Nicht enthalten:** redaktionelle Produktionsfreigabe der 100 Aufgaben, vollständiger iPhone-Regressionstest und formale Go-live-Freigabe.
