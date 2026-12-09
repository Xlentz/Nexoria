# Nexoria – Arbeitsstand und Übergabe

**Stand:** 09.12.2026 · Version 0.9.6-rc.21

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
- Automatisch bestanden: Tests, Produktions-Gate, Build, Geräte-Emulation, Offline-Betrieb, WCAG 2.2 AA (axe-core), Tastatur- und Fokustest sowie PWA-Manifest.
- Quellen sind seit RC21 interner Rechercheleg: in jeder Aufgabe gespeichert, in der App nicht angezeigt. Stand der letzten Linkprüfung: 310 von 345 erreichbar, kein Link bekannt tot.
- Die GitHub-Actions-Läufe für RC18 und RC19 waren erfolgreich.
- Gerätetest auf dem iPhone am 09.12.2026 abgeschlossen: Safari, Home-Bildschirm-App und Offline-Betrieb funktionieren. Die beiden Befunde (Home-Bildschirm-App zeigte 404, Lernziel verriet die Lösung) sind in RC20 behoben.
- Ein VoiceOver-Test ist nach Entscheidung des Projektinhabers nicht erforderlich. Die Tastatur- und Fokussteuerung ist automatisch geprüft.

**Verlauf**
Die Release-Notes RC13 bis RC21 liegen im Hauptordner. Die Prüfprotokolle liegen in `docs/verification/<RC>/`.

## 2. Offene Punkte

- [ ] Inhalte für den Tab „Lernen“ planen und erstellen

### Checkliste für den Gerätetest (iPhone oder iPad, etwa 10 Minuten)

Nach größeren Änderungen an Oberfläche, Offline-Betrieb oder App-Installation erneut durchgehen. Schritt 6 (VoiceOver) ist optional.

1. Die Website in Safari öffnen. Wissen, Denken und Profil antippen: Alles muss lesbar sein, ohne seitliches Verrutschen.
2. Eine Wissenswelt öffnen und drei Aufgaben beantworten. Einen Hinweis aufdecken, eine Quelle antippen.
3. In der Denkwerkstatt einen Bereich starten und eine Aufgabe lösen.
4. Teilen → „Zum Home-Bildschirm“. Die App vom Home-Bildschirm starten.
5. Flugmodus einschalten, die App neu starten und eine Wissenswelt öffnen. Sie muss offline funktionieren.
6. Optional: Einstellungen → Bedienungshilfen → VoiceOver einschalten. Eine Aufgabe beantworten: Nach „Antwort prüfen“ muss VoiceOver „Richtig beantwortet“ oder „Noch nicht richtig“ vorlesen.
7. Abweichungen notieren (Screenshot genügt) und in der nächsten Sitzung nennen.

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
5. Jede Quelle abrufen und mit der Aussage abgleichen. Als Quellenangabe den Titel der Seite eintragen, keine Platzhalter wie „Fachquelle“. Quellen sind interner Rechercheleg und erscheinen nicht in der App.
6. `npm run sync:content` ausführen.
7. Prüfläufe starten:
   - `npm run validate:content`
   - `npm test`
   - `npm run release:gate`
   - `npm run build`

### Neues Release

1. Version in `package.json`, `package-lock.json` und `public/sw.js` (`CACHE_NAME`) erhöhen.
2. Prüfprotokolle nach `docs/verification/<RC>/` legen. Werkzeuge dafür liegen in `docs/verification/RC21/werkzeuge/`:
   - `geraete-und-offline-test.cjs`: Geräte-Emulation und Offline-Test, mit Playwright gegen `npm run preview`
   - `barrierefreiheit-axe.cjs`: WCAG-Prüfung mit axe-core
   - `quellenlinks-pruefen.py`: Erreichbarkeit aller Quellen (gelegentliche Wartung, kein Release-Kriterium)
   - `tastatur-test.cjs`: Tastaturbedienung und Fokussteuerung
   - `pwa-manifest-test.cjs`: Startadresse und Icons der Home-Bildschirm-App
3. Release-Notes schreiben und README und `RELEASE-GATE-CHECKLIST.md` aktualisieren.
4. `SHA256-MANIFEST-<RC>.json` erzeugen; das alte Manifest entfernen.

## 4. Veröffentlichung

- Repository `Xlentz/Nexoria`, Branch `main`.
- Ein Push auf `main` startet `.github/workflows/deploy-pages.yml`. Der Workflow prüft und baut die App und veröffentlicht sie auf GitHub Pages. Schlägt eine Prüfung fehl, bleibt die alte Version online.
