# Nexoria V0.9.6-RC20 – Befunde aus dem iPhone-Test

**Stand:** 09.12.2026  
**Basis:** RC19

## 1. Home-Bildschirm-App öffnete eine 404-Seite

**Befund:** Wer Nexoria auf dem iPhone zum Home-Bildschirm hinzugefügt und von dort gestartet hat, sah die GitHub-Seite „404 – File not found“.

**Ursache:** `index.html` band das Web-App-Manifest relativ ein (`./manifest.webmanifest`). Vite hat die Datei deshalb beim Build nach `assets/manifest-<hash>.webmanifest` verschoben. Die Angaben `start_url` und `scope` („./“) bezogen sich damit auf den Ordner `assets/`, in dem es keine Seite gibt. Die Pfade der App-Icons zeigten aus demselben Grund ebenfalls ins Leere.

**Korrektur**
- Das Manifest wird jetzt als feste Datei aus `public/` eingebunden (`/manifest.webmanifest`). Vite schreibt den Verweis passend zur Seitenadresse um und lässt die Datei im Hauptverzeichnis.
- `start_url` und `scope` zeigen damit auf die Startseite. Alle drei Icons sind erreichbar.

**Absicherung**
- Neuer Test `pwa-manifest-test.cjs` in `docs/verification/RC20/werkzeuge/`. Er prüft gegen den fertigen Build, dass Startadresse und Icons erreichbar sind.
- Zusätzlich ein Regressionstest in `tests/test_rc16_editorial_review.py`.

**Wichtig für bereits installierte Apps:** Das alte Symbol auf dem Home-Bildschirm merkt sich die falsche Adresse. Es muss einmal gelöscht und über Safari → Teilen → „Zum Home-Bildschirm“ neu angelegt werden.

## 2. Lernziel verriet die Lösung

**Befund:** Über jeder Frage stand das Lernziel der Aufgabe. In vielen Aufgaben nannte es die Lösung. Beispiel: „Koordination als Steuerung und Abstimmung von Bewegungen verstehen“ stand über der Frage, deren richtige Antwort „Koordination“ ist. Eine Stichprobe ergab mindestens 50 solcher Aufgaben, etwa bei Athen, Lübeck, Cusco und Konstantinopel.

**Korrektur**
- In Wissenswelten und Denkwerkstatt erscheint das Lernziel erst nach dem Beantworten, in der Rückmeldung unter „Lernziel:“.
- Vor der Antwort stehen nur noch Schwierigkeitsgrad und Frage.
- Ein Regressionstest stellt sicher, dass das Lernziel nicht wieder vor der Antwort erscheint.

## 3. Prüfungen (RC20)

Die Protokolle liegen in `docs/verification/RC20/`.

- **Content-Schema:** 842 Datensätze; Spiegel `content/` = `public/content/`
- **Tests:** Python 156/156, Node 35/35
- **Produktions-Gate:** PASS (published=808, retired=34)
- **Quality Gates:** alle 7 Wissenswelten `PASS_WITH_EDITORIAL_REVIEW`
- **TypeScript-Check und Vite-Build:** bestanden
- **Geräte-Emulation und Offline-Test:** bestanden
- **axe-core, WCAG 2.2 AA:** 0 Verstöße
- **Tastatur- und Fokustest:** bestanden
- **PWA-Manifest:** Startadresse `/` mit HTTP 200; alle Icons erreichbar (neu)

## 4. Weiterhin offen

- Gerätetest auf iPhone/iPad fortsetzen. Ab Schritt 4 der Checkliste muss die App neu zum Home-Bildschirm hinzugefügt werden.
- 35 Quellenlinks einmal im Browser öffnen.
- Inhalte für den Tab „Lernen“.
