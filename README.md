# Nexoria – V0.9.3

Nexoria ist eine lokal im Browser laufende Lern- und Denkplattform. V0.9.3 integriert vier nutzbare Wissenswelten und führt die Kategorie **Wissenschaft & Weltall** mit 100 redaktionell geprüften Aufgaben in den internen privaten Testkreis.

## Produktbereiche

- **Start** – Einstieg und Überblick
- **Wissen** – Wissenswelten und Aufgaben
- **Denken** – Logik- und Denkaufgaben
- **Lernen** – vorbereiteter Lernbereich
- **Profil** – lokales Profil, Darstellungs- und Schwierigkeitspräferenzen sowie Lernfortschritt/-verlauf

Die App verwendet React 18, TypeScript (strict) und Vite. Profil- und Lerninformationen werden lokal im Browser gespeichert. Es gibt keine Anmeldung, kein Backend und keine Cloud-Synchronisierung.

## Integrierte Wissenswelten

- **Natur & Umwelt** – 100 Aufgaben
- **Zahlen & Mathematik** – 100 Aufgaben
- **Geschichte & Welt** – 100 Aufgaben
- **Wissenschaft & Weltall** – 100 Aufgaben

Die vier Wissenswelten sind in der Navigation der Wissensseite registriert und werden aus getrennten Content-Dateien geladen. Die Schwierigkeitspräferenz Leicht, Mittel oder Schwer priorisiert die Aufgabenreihenfolge; sie filtert keine Schwierigkeitsstufe aus.

### Wissenschaft & Weltall – redaktioneller Status

Der Bestand umfasst 100 Aufgaben aus Astronomie, Sternen und Galaxien, Raumfahrt, Physik, Chemie sowie wissenschaftlichem Arbeiten. Alle 100 Aufgaben stehen auf `reviewed`; Quellenzuordnung, Antwortlogik, Erklärungen, Hinweise und Altersorientierung wurden redaktionell geprüft. Die Altersgruppen Junior (8–10), Senior (11–14) und Experte (ab 15) sind Orientierung, keine Zugangsbeschränkung. Maßgeblich bleibt Kompetenz vor Alter.

**Technischer Vorbehalt:** Der TypeScript-/Vite-Produktionsbuild konnte in der Arbeitsumgebung wegen nicht installierbarer npm-Abhängigkeiten nicht bestätigt werden. Content-Validierung und Tests sind bestanden. Vor einer Weitergabe ist ein erfolgreicher Build und ein Smoke-Test auf dem Zielgerät erforderlich.

## Lokal starten

Voraussetzungen: Node.js 20 oder neuer und npm.

```bash
npm ci
npm run dev
```

Wissenswelten direkt öffnen:

```text
http://localhost:5173/#wissen
http://localhost:5173/?world=science-space#wissen
```

## Qualitätsprüfungen und Build

```bash
python -m pip install -r requirements-content.txt
python scripts/validate_content.py public/content/knowledge/natur-umwelt/tasks.json public/content/knowledge/zahlen-mathematik/tasks.json public/content/knowledge/geschichte-welt/tasks.json public/content/knowledge/wissenschaft-welt/tasks.json
python -m unittest discover -s tests -p "test_*.py" -v
npm test
npm run build
npm run preview
```

`npm run build` führt den TypeScript-Check, den Vite-Produktionsbuild und die Generierung des Service Workers aus. `package.json` und `package-lock.json` müssen dieselbe Version führen.

## Privater Testkreis und Hosting

Diese Revision ist für einen begrenzten privaten Testkreis vorbereitet, nicht für einen öffentlichen Release. Die statischen Aufgaben-JSON-Dateien liegen im Verzeichnis `public/` und sind bei einer GitHub-Pages-Veröffentlichung öffentlich abrufbar. `draft` oder `reviewed` ist kein Zugriffsschutz. **GitHub Pages ist für einen tatsächlich geschlossenen Bekanntenkreis ungeeignet**, sofern kein zusätzlicher Zugriffsschutz vorgeschaltet ist. Für private Nutzung lokale Weitergabe oder zugriffsgeschütztes Hosting verwenden.

Die bisherige automatische Pages-Veröffentlichung ist deaktiviert. Eine spätere Veröffentlichung benötigt einen separaten, ausdrücklich freigegebenen Deployment-Schritt.

## Daten und Datenschutz

Profil- und Lerninformationen werden lokal im jeweiligen Browser gespeichert. Das Löschen der Browserdaten kann lokale Lernstände entfernen. Es gibt keine Konten- oder Cloud-Synchronisierung. Die statischen Aufgaben-JSON-Dateien enthalten keine privaten oder vertraulichen Nutzerdaten.
