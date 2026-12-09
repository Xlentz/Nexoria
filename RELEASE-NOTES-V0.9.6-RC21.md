# Nexoria V0.9.6-RC21 – Quellen nur noch intern

**Stand:** 09.12.2026  
**Basis:** RC20

## 1. Quellen werden in der App nicht mehr angezeigt

**Entscheidung des Projektinhabers (09.12.2026):** Die Quellenlinks entfallen aus der Oberfläche. Die Quellen selbst bleiben in den Daten erhalten.

**Was sich ändert**
- In der Rückmeldung nach einer Antwort fehlen jetzt die Quellenliste und der Hinweis „Externe Quellen öffnen Websites außerhalb von Nexoria“. Die Rückmeldung zeigt nur noch drei Dinge: ob die Antwort richtig war, die Erklärung und das Lernziel.
- Die App enthält keine Links mehr zu externen Websites.
- Die zugehörigen Styles (`.source-list`, `.source-disclaimer`) sind entfernt.

**Was bleibt**
- Das Feld `sources` bleibt in jeder Aufgabe gespeichert, als interner Rechercheleg. Bei neuen Wissensaufgaben ist es weiterhin Pflicht.
- Die Quelle wird beim Erstellen abgerufen und mit der Aussage abgeglichen. Sie dient auch zur Nachprüfung bei Rückfragen oder veralteten Fakten.
- Diese Regel ist in `CLAUDE.md` und `docs/REDAKTIONSPROZESS.md` festgehalten.

**Folgen**
- Die Linkprüfung ist kein offener Release-Punkt mehr. Die 35 Links, die sich nicht automatisch prüfen ließen, muss niemand im Browser öffnen.
- Das Werkzeug `quellenlinks-pruefen.py` bleibt für gelegentliche Wartung erhalten.

**Tests**
- Neu: Die App zeigt keine Quellen an, und jede veröffentlichte Wissensaufgabe behält ihre Quellen.
- Angepasst: Der RC13-Test, der den Hinweis auf externe Quellen verlangte, prüft jetzt, dass die App keine externen Links öffnet.

## 2. Dokumentation zum Gerätetest

Der iPhone-Test vom 09.12.2026 mit Safari, Home-Bildschirm-App und Offline-Betrieb ist als bestanden eingetragen. Ein VoiceOver-Test ist nach Entscheidung des Projektinhabers nicht vorgesehen. Die Tastatur- und Fokussteuerung prüft weiterhin ein automatischer Test.

## 3. Prüfungen (RC21)

Die Protokolle liegen in `docs/verification/RC21/`.

- **Content-Schema:** 842 Datensätze; Spiegel `content/` = `public/content/`
- **Tests:** Python 158/158, Node 35/35
- **Produktions-Gate:** PASS (published=808, retired=34)
- **Quality Gates:** alle 7 Wissenswelten `PASS_WITH_EDITORIAL_REVIEW`
- **TypeScript-Check und Vite-Build:** bestanden
- **Geräte-Emulation und Offline-Test:** bestanden
- **axe-core, WCAG 2.2 AA:** 0 Verstöße
- **Tastatur- und Fokustest:** bestanden
- **PWA-Manifest:** bestanden

## 4. Offen

- Inhalte für den Tab „Lernen“
