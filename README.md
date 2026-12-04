# Nexoria – V0.8.0

Nexoria ist eine lokal im Browser laufende Lern- und Denkplattform. V0.8.0 führt das vereinfachte Schwierigkeitssystem ein. Die Inhaltsbestände bleiben redaktionell im jeweiligen Aufgabenstatus gekennzeichnet.

## Produktbereiche

- **Start** – Einstieg und Überblick
- **Wissen** – Wissenswelten und Themen; aktuell ist Natur & Umwelt als Wissenswelt integriert
- **Denken** – vorbereitetes Modul für Logik- und Denkaufgaben
- **Lernen** – vorbereiteter Lernbereich
- **Profil** – lokales Profil, Darstellungs- und Schwierigkeitspräferenzen sowie Lernfortschritt/-verlauf

Die App verwendet React 18, TypeScript (strict) und Vite. Profil- und Lerninformationen werden lokal im Browser gespeichert. In dieser Version gibt es keine Anmeldung, kein Backend und keine Cloud-Synchronisierung.

## Wissenswelt Natur & Umwelt

Der Wissenswelt enthält 100 Aufgaben mit Single Choice, Kurzantwort, Zuordnung und Sortieren. Die Schwierigkeitspräferenz Leicht, Mittel oder Schwer priorisiert die Aufgabenreihenfolge; alle Schwierigkeitsstufen bleiben verfügbar. Aufgabenstatus und Lernereignisse sind lokal.

**Redaktioneller Status:** Die 100 Aufgaben sind weiterhin `draft`. Der automatisierte Validator und das Quality Gate prüfen Struktur und definierte Regeln; sie ersetzen keine vollständige Einzelprüfung aller Fakten, Quellenbelege, Didaktik und Dubletten. Nicht freigegebene Aufgaben sind kein veröffentlichter Produktionsinhalt.

Die Wissensweltdaten liegen im statischen Verzeichnis `public/` und sind bei einer GitHub-Pages-Veröffentlichung öffentlich abrufbar. `draft` ist kein Zugriffsschutz. Deshalb darf diese Alpha nur als ausdrücklich gekennzeichnete Testversion bereitgestellt werden.

## Lokal starten

Voraussetzungen: Node.js 22 (CI) bzw. Node.js 20 oder neuer und npm.

```bash
npm ci
npm run dev
```

Für die Wissensweltansicht:

```text
http://localhost:5173/#wissen
# Zahlen & Mathematik direkt testen:
http://localhost:5173/?world=math#wissen
```

## Qualitätsprüfungen und Build

```bash
python -m pip install -r requirements-content.txt
python scripts/validate_content.py public/content/knowledge/natur-umwelt/tasks.json public/content/knowledge/zahlen-mathematik/tasks.json
python scripts/quality_gate.py public/content/knowledge/natur-umwelt/tasks.json
python scripts/quality_gate.py public/content/knowledge/zahlen-mathematik/tasks.json
python -m unittest discover -s tests -p "test_*.py" -v
npm ci
npm test
npm run build
npm run preview
```

`npm run build` führt den TypeScript-Check, den Vite-Produktionsbuild und die Generierung des Service Workers aus. Der Service-Worker-Cache erhält die Version aus `package.json`; `package.json` und `package-lock.json` müssen deshalb dieselbe Version führen.

## GitHub Actions – technische Validierung

Der Workflow `.github/workflows/validate.yml` läuft bei Pull Requests gegen `main`, bei Pushes auf `main` und manuell über **Actions → Nexoria – technische Validierung (ohne Deployment) → Run workflow**.

Er führt folgende Schritte aus:

1. Content-Validator
2. Content Quality Gate
3. `npm ci`
4. `npm test` (Python- und Node-Tests)
5. `npm run build` (TypeScript-Check, Vite-Build und Service-Worker-Generierung)

Der Workflow besitzt ausschließlich `contents: read`. Er konfiguriert GitHub Pages nicht, lädt kein Pages-Artefakt hoch und veröffentlicht nichts.

## GitHub Pages und Veröffentlichung

Die bisherige automatische Pages-Veröffentlichung wurde vorsorglich deaktiviert. Der frühere Workflow liegt zu Dokumentationszwecken unter `docs/archived-workflows/deploy-pages.yml.disabled` und wird von GitHub Actions nicht ausgeführt.

**Wichtig:** Das Entfernen des Workflows löscht keine bereits veröffentlichte GitHub-Pages-Version. Falls Pages zuvor aktiviert war, kann eine bestehende Veröffentlichung weiterhin erreichbar sein. Vor einer weiteren Veröffentlichung ist der Pages-Status im Repository separat zu prüfen und die öffentliche Zugänglichkeit der `draft`-Daten zu berücksichtigen.

Eine spätere Veröffentlichung benötigt einen separaten, ausdrücklich freigegebenen Deployment-Schritt. Ein grüner CI-Lauf ist keine redaktionelle Freigabe und kein Go-live-Beschluss.

## Daten und Datenschutz

Die Anwendung speichert Profil- und Lerninformationen lokal im jeweiligen Browser. Das Löschen der Browserdaten kann lokale Lernstände entfernen. Es gibt keine Konten- oder Cloud-Synchronisierung. Die statischen Aufgaben-JSON-Dateien sind bei Veröffentlichung öffentlich lesbar und dürfen keine privaten oder vertraulichen Daten enthalten.

## Release-Status V0.6.3-alpha

- Paket- und Lockfile-Version vereinheitlicht.
- Python-Testimport für lokale Ausführung und CI stabilisiert.
- GitHub-Actions-Workflow um Python-Setup, Quality Gate, vollständige Python-Tests sowie adaptive und Task-Selection-Tests ergänzt.
- Dokumentation auf den tatsächlichen Alpha-/Wissensweltstatus aktualisiert.
- **Nicht enthalten:** redaktionelle Produktionsfreigabe der 100 Aufgaben, vollständiger iPhone-Regressionstest und formale Go-live-Freigabe.


## Integrierte Wissenswelten

- Natur & Umwelt: 100 Aufgaben im Alpha-Wissenswelt.
- Zahlen & Mathematik: 100 Aufgaben im Alpha-Wissenswelt (V0.6.4).

Beide Bestände bleiben im Status `draft`; die technische Integration ist keine redaktionelle Veröffentlichungsfreigabe.


## V0.7.1 – Alters- und Schwierigkeitssteuerung

Im Profil kann ein Alter von 8 bis 99 Jahren hinterlegt werden. Die Angabe bleibt lokal auf dem Gerät. Ist ein Alter gesetzt, werden Aufgaben außerhalb ihrer `ageRange` nicht angeboten. Ohne Altersangabe ist der Altersfilter deaktiviert. Die Schwierigkeitspräferenz wirkt direkt auf den Aufgabenpool; die automatische Anpassung erfolgt themenbezogen anhand der letzten acht regulären Antworten.


## V0.8.0 – Vereinfachtes Schwierigkeitssystem

Alterseingaben und Altersfilter entfallen vollständig. Im Profil gibt es eine zentrale Schwierigkeitspräferenz mit Leicht, Mittel und Schwer. Sie priorisiert die Reihenfolge, schließt aber keine Aufgaben aus. Die automatische Anpassung wurde deaktiviert. Bestehende Lernereignisse bleiben erhalten; alte adaptive Leistungsdaten werden nicht mehr verwendet oder gelöscht.
