# Nexoria – Arbeitsstand und Übergabe

**Stand:** 09.12.2026 · Version 0.9.6-rc.18

Diese Datei ist der Einstiegspunkt für jede neue Arbeitssitzung, auch mit Claude. Sie fasst zusammen, wo das Projekt steht, was offen ist und wie Erweiterungen ablaufen. Die verbindlichen Arbeitsregeln stehen in `CLAUDE.md`, der Prüfablauf für Aufgaben in `docs/REDAKTIONSPROZESS.md`.

## 1. Aktueller Stand

**Bestand**
- 808 veröffentlichte Aufgaben, 34 ausgemustert (`retired`).
- 7 Wissenswelten mit je etwa 100 Aufgaben:
  - Natur & Umwelt
  - Zahlen & Mathematik
  - Geschichte & Welt
  - Wissenschaft & Welt
  - Technik & Digitales
  - Sport & Bewegung
  - Sprache & Kommunikation
- 5 Denkbereiche:
  - Logik
  - Muster & Reihen
  - Räumliches Denken
  - Strategie & Planung
  - Knobelaufgaben
- Tab „Lernen“: Platzhalter für eigenständige schulische Lernthemen, ohne Bezug zu den übrigen Inhalten. Er wird später gefüllt.

**Prüfstand**
- Jede veröffentlichte Aufgabe wurde von Claude redaktionell geprüft. Eine menschliche Freigabe ist nicht vorgesehen.
- Antwortlängen sind ausgeglichen. Ein Test stellt sicher, dass die richtige Antwort nicht auffällig oft die längste ist.
- Automatisch bestanden: Tests, Produktions-Gate, Build, Geräte-Emulation, Offline-Betrieb und WCAG 2.2 AA (axe-core).
- 345 Quellenlinks wurden geprüft, tote Links ersetzt.

**Verlauf**
Die Release-Notes RC13 bis RC18 liegen im Hauptordner. Die Prüfprotokolle liegen in `docs/verification/<RC>/`.

## 2. Offene Punkte

- [ ] Test auf echten Geräten mit Safari (iPhone/iPad), PWA-Installation und Update
- [ ] Manuelle Prüfung mit Screenreader (VoiceOver) und Tastatur
- [ ] Bestätigen, dass der GitHub-Actions-Lauf nach dem Hochladen erfolgreich ist
- [ ] 49 Quellenlinks einmal im Browser öffnen. Die Websites blocken automatische Abrufe, deshalb ließen sie sich nicht automatisch prüfen. Liste: `docs/verification/RC18/quellenlinks.txt`
- [ ] Inhalte für den Tab „Lernen“ planen und erstellen

## 3. Ablauf für Erweiterungen

### Neue Aufgaben oder Wissensbereiche

1. Aufgaben direkt in `public/content/<bereich>/<welt>/tasks.json` anlegen. Schema: `schemas/`.
2. Jede Aufgabe beim Schreiben nach `docs/REDAKTIONSPROZESS.md` prüfen:
   - fachlich;
   - didaktisch;
   - Antwortlogik;
   - Dubletten;
   - technisch.
3. Das `review`-Feld setzen: Datum und Prüfer „Nexoria-Redaktion – Claude (KI-Redaktionsprüfung)“.
4. Bei Auswahlaufgaben die Ablenker ähnlich lang wie die richtige Antwort halten.
5. Jede Quelle abrufen und mit der Aussage abgleichen.
6. `npm run sync:content` ausführen.
7. Prüfläufe starten:
   - `npm run validate:content`
   - `npm test`
   - `npm run release:gate`
   - `npm run build`

### Neues Release

1. Version in `package.json`, `package-lock.json` und `public/sw.js` (`CACHE_NAME`) erhöhen.
2. Prüfprotokolle nach `docs/verification/<RC>/` legen. Werkzeuge dafür liegen in `docs/verification/RC18/werkzeuge/`:
   - `geraete-und-offline-test.cjs`: Geräte-Emulation und Offline-Test, mit Playwright gegen `npm run preview`
   - `barrierefreiheit-axe.cjs`: WCAG-Prüfung mit axe-core
   - `quellenlinks-pruefen.py`: Erreichbarkeit aller Quellen
3. Release-Notes schreiben und README und `RELEASE-GATE-CHECKLIST.md` aktualisieren.
4. `SHA256-MANIFEST-<RC>.json` erzeugen; das alte Manifest entfernen.

## 4. Veröffentlichung

- Repository `Xlentz/Nexoria`, Branch `main`.
- Ein Push auf `main` startet `.github/workflows/deploy-pages.yml`. Der Workflow prüft und baut die App und veröffentlicht sie auf GitHub Pages. Schlägt eine Prüfung fehl, bleibt die alte Version online.
