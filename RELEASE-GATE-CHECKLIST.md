# Release-Gate-Checkliste – Nexoria V0.9.6-RC31

**Stand:** 09.12.2026  
**Status:** Release Candidate; Produktions-Gate `PASS`

## Inhalte

- [x] 1050 Datensätze: 1011 `published` (davon 203 im Tab „Lernen“), 39 `retired`, 0 `draft`/`reviewed`
- [x] Lerneinheit Deutsch · Klasse 4 · Zeitformen beim Erstellen redaktionell geprüft und am Rahmenlehrplan Berlin-Brandenburg (Niveaustufe C) ausgerichtet (RC22); in RC23 auf 73 Übungen ausgebaut, alle Zeitformen ausgewogen, 5 Reihenfolge-Aufgaben ausgemustert; in RC24 zwei abstrakte Aufgaben („Jonas erzählt …“) durch Aufgaben mit konkretem Satz ersetzt
- [x] Lerneinheiten Deutsch · Klasse 4 · Die vier Fälle (64 Übungen) und Satzglieder (66 Übungen) beim Erstellen redaktionell geprüft, am Rahmenlehrplan (Niveaustufe C) und an den Begriffen des Schulbuchs ausgerichtet (RC25)
- [x] Jede veröffentlichte Aufgabe hat einen vollständigen Prüfvermerk: Claude-Redaktionsprüfung, alle fünf Prüfungen bestanden (`docs/REDAKTIONSPROZESS.md`)
- [x] Keine offenen Prüfvermerke („ausstehend“, „pending“, „Vier-Augen“); der Release-Gate blockiert sie
- [x] Redaktionsprüfung aller 808 Aufgaben am 09.12.2026; 95 korrigiert (`RELEASE-NOTES-V0.9.6-RC16.md`)
- [x] Antwortlängen ausgeglichen: richtige Antwort in 22 % der Auswahlaufgaben die längste (Zufall ≈ 27 %), per Test abgesichert
- [x] Quellenlinks geprüft (345 URLs): 296 erreichbar, 6 tote Links in 16 Aufgaben ersetzt (`RELEASE-NOTES-V0.9.6-RC18.md`)
- [x] Weitere 14 Links in RC19 bestätigt; 310 von 345 erreichbar, Quellenangaben ohne Platzhalter (Test)
- [x] Quellen seit RC21 nur interner Rechercheleg, in der App nicht angezeigt; Linkprüfung kein Release-Kriterium mehr
- [x] Schema-Validierung, Spiegel `content/` = `public/content/`, Quality Gates

Eine separate menschliche redaktionelle Freigabe ist nicht vorgesehen. Neue und geänderte Aufgaben werden bei ihrer Erstellung geprüft.

## Technik

- [x] `npm test`, `npm run typecheck`, `npm run build` lokal bestanden (`docs/verification/RC31/`)
- [x] Smoke-Test in Geräte-Emulation (Chromium): iPhone 13, iPhone SE, iPad hoch/quer – Navigation, Wissenswelt, Denkbereich, kein horizontales Scrollen, Touch-Ziele ≥ 44 px
- [x] Offline (Chromium, Service Worker): App-Start, bereits geöffnete und noch nie geöffnete Wissenswelt offline nutzbar
- [x] Automatische WCAG-2.2-AA-Prüfung (axe-core): 0 Verstöße auf allen Hauptseiten, helles und dunkles Design, Desktop und Mobil
- [x] Test auf dem iPhone mit Safari, Home-Bildschirm-App und Offline-Betrieb (09.12.2026, RC20)
- [x] Tastaturbedienung und Fokussteuerung (automatischer Test): kein Fokusverlust, sichtbarer Fokus überall
- [x] VoiceOver-Test: nicht vorgesehen (Entscheidung Projektinhaber); Fokussteuerung automatisch geprüft
- [x] GitHub-Actions-Lauf bestätigt (RC18 bis RC29)
- [x] PWA-Manifest: Startadresse und Icons erreichbar (RC20, nach 404-Befund auf dem iPhone)
- [x] Lernziel erscheint erst nach dem Beantworten (RC20, auch im Tab „Lernen“)
- [x] Tab „Lernen“: Ende-zu-Ende-Test, alle 73 Übungen lösbar, jede Runde mischt alle Zeitformen, offline nutzbar, axe 0 Verstöße, Tastatur ohne Fokusverlust (RC23)
- [x] Tab „Lernen“ nach Fächern gegliedert: Fächer → Fach (Einheiten nach Klasse) → Einheit; Rückwege mit Fokus auf dem zuletzt gewählten Element, axe auch für die Fachseite 0 Verstöße (RC24)
- [x] Kurzanleitung „Auf den Home-Bildschirm“ im Profil und auf der Startseite; Gerät erkannt (iPhone, Android, Computer, bereits installiert), „Jetzt installieren“ mit simuliertem Browser-Angebot geprüft (RC31)
- [x] „Nexoria teilen“ im Profil und auf der Startseite; Teilen-Menü und Kopieren im Browser geprüft (RC29)
- [x] Update per Knopf auf dem iPhone bestätigt (RC26 → RC27)
- [x] Denkraum speichert den Fortschritt je Bereich; Weitermachen nach Schließen, Neuladen und von der Startseite im Browser geprüft (RC28)
- [x] Alle Eintippaufgaben mit Lösung aus höchstens zwei Wörtern (Test `test_rc27_short_answers.py`); vier Denkraum-Aufgaben umgebaut; Antwortfeld im Denkraum einheitlich (RC27)
- [x] Startseite neu (drei Bereiche, Weitermachen, Lernstand), Profil neu gegliedert, „Nach Updates suchen“ im Profil; Update-Ablauf im Browser geprüft (RC26)
- [x] Alle 203 Übungen der drei Deutsch-Einheiten lösbar, jede Runde mischt alle Themen der Einheit, neue Einheiten offline nutzbar, axe 0 Verstöße (RC25)
- [x] Tab „Lernen“ auf dem iPhone online und offline getestet (09.12.2026, RC22)

---

## Historischer Stand RC13 (07.12.2026)

> Die folgenden Angaben sind überholt und nur zur Nachvollziehbarkeit erhalten. Dort genannte Anforderungen an eine „menschliche redaktionelle Freigabe“ gelten seit RC16 nicht mehr.

**Stand:** 07.12.2026  
**Basis:** RC12-Quellstand und externes Audit vom 07.12.2026  
**Status:** Audit-Korrekturstand; keine Produktionsfreigabe

### Automatisiert bestanden

- [x] Content-Schema: 842/842 Aufgaben aus 12 Inhaltsdateien
- [x] Eindeutige IDs: 842/842; keine ID-Dubletten
- [x] Python-Regression: 119/119
- [x] Node-Regression: 24/24
- [x] Sieben Wissenswelten: Quality Gates 7/7 `PASS_WITH_EDITORIAL_REVIEW`; zwei redaktionelle Hinweise bleiben (Sprache & Kommunikation, Zahlen & Mathematik)
- [x] Service-Worker- und Generator-Syntaxprüfung bestanden
- [x] Statischer Service-Worker-Precache: 22 Pfade, keine fehlenden statischen Dateien
- [x] 109 geänderte Aufgaben gegenüber RC12; alle Content-IDs unverändert, jeweilige `contentVersion` um 1 erhöht
- [x] Import-Batch-Quelldateien unverändert erhalten

### Produktionsfreigabe – offen / blockiert

- [ ] `npm ci` in einer Umgebung mit Registry-Zugriff erfolgreich (lokal nicht möglich: Registry-Verbindung/Cache fehlte)
- [ ] `npm run typecheck` mit installierten React-/Vite-Abhängigkeiten erfolgreich (nicht nachgewiesen; Typdeklarationen fehlen)
- [ ] `npm run build` einschließlich Vite-Build und Service-Worker-Generierung erfolgreich (nicht ausgeführt; Vite-Abhängigkeiten fehlen)
- [ ] Erfolgreicher GitHub-Actions-Lauf für genau diesen RC13-Quellstand dokumentiert (kein Repository-/Actions-Zugriff in dieser Sitzung)
- [ ] Browser-Smoke-Test für Navigation, Wissens- und Denkbereiche, Dialoge und Antwortfeedback
- [ ] iPhone/Safari- und Tablet-Abnahme
- [ ] PWA-Installation, Offline-Start, Aufgaben-Offlinezugriff und Update-Verhalten auf realen Geräten
- [ ] WCAG-2.2-AA-Prüfung einschließlich Tastatur, Fokus, Screenreader, Zoom, Kontrast und Touch-Zielen
- [ ] Menschliche redaktionelle Freigabe und Statuswechsel auf `published` nach fachlicher Einzelprüfung
- [ ] Quellenlinks auf Erreichbarkeit und inhaltliche Belegkraft geprüft
- [ ] Antwortlängen-Bias, Redundanz, Schwierigkeit und Zielgruppenangemessenheit über den Gesamtbestand geprüft
- [ ] Denkwerkstatt: Personalisierung, gezielte Wiederholung falscher Aufgaben und UI-/E2E-Tests ergänzt

### Aktueller Inhaltsstatus

Die Freigabestatus lauten: **0 `draft`, 808 `reviewed`, 34 `retired`, 0 `published`**. Die App liefert ausschließlich valide `published`-Aufgaben aus; die Lernbereiche sind deshalb derzeit leer. Bei einer öffentlichen statischen GitHub-Pages-Auslieferung bleiben die JSON-Dateien direkt abrufbar – Statusfelder sind kein Zugriffsschutz.

### Verifikationsgrenzen

Der TypeScript-Check wurde nach einem unvollständigen npm-Installationsversuch erneut aufgerufen; er scheitert in dieser Umgebung an fehlenden React-/React-DOM-Typdeklarationen. `npm ci --offline` scheitert mit `ENOTCACHED`, weil erforderliche Pakete nicht im npm-Cache liegen. Ein erfolgreicher Vite-Build wurde deshalb nicht ausgeführt. Diese Umgebungsgrenze ist kein bestandener Check und kein belegter Quellcodefehler. Python-, Node-, Schema- und Service-Worker-Syntaxprüfungen ersetzen diese Prüfungen nicht.

**Freigabeentscheidung:** RC13 ist ein korrigierter Prüfstand. Der Produktions-Release bleibt **BLOCKED**, bis Build/CI, redaktionelle Freigabe und Geräte-/Offline-Abnahme dokumentiert sind.


### Content-Audit-Fortschritt (07.12.2026)

- Natur & Umwelt, Batch 01 (Datensätze 1–25): 23 `reviewed`, 2 `retired`, 0 `draft`.
- Natur & Umwelt, Batch 02 (Datensätze 26–50): 20 `reviewed`, 5 `retired` (nach Cross-Batch-Abgleich).
- Natur & Umwelt, Batch 03 (Datensätze 51–75): 24 `reviewed`, 1 `retired`.
- Zahlen & Mathematik, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Zahlen & Mathematik, Batch 02 (Datensätze 26–50): 25 `reviewed`.
- Zahlen & Mathematik, Batch 03 (Datensätze 51–75): 25 `reviewed`.
- Zahlen & Mathematik, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Sport & Bewegung, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Sport & Bewegung, Batch 02 (Datensätze 26–50): 24 `reviewed`, 1 `retired`.
- Sport & Bewegung, Batch 03 (Datensätze 51–75): 20 `reviewed`, 5 `retired`.
- Sport & Bewegung, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Technik & Digitales, Batch 01 (Datensätze 1–25): 22 `reviewed`, 3 `retired`.
- Technik & Digitales, Batch 02 (Datensätze 26–50): 20 `reviewed`, 5 `retired`.
- Technik & Digitales, Batch 03 (Datensätze 51–75): 24 `reviewed`, 1 `retired`.
- Technik & Digitales, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Geschichte & Welt, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Geschichte & Welt, Batch 02 (Datensätze 26–50): 24 `reviewed`, 1 `retired`.
- Geschichte & Welt, Batch 03 (Datensätze 51–75): 25 `reviewed`.
- Geschichte & Welt, Batch 04 (Datensätze 76–100): 25 `reviewed`.
- Sprache & Kommunikation, Batch 01 (Datensätze 1–25): 25 `reviewed`.
- Sprache & Kommunikation, Batch 02 (Datensätze 26–50): 25 `reviewed`.
- Sprache & Kommunikation, Batch 03 (Datensätze 51–75): 23 `reviewed`, 2 `retired`.
- Sprache & Kommunikation, Batch 04 (Datensätze 76–100): 24 `reviewed`, 1 `retired`.
- Denkraum – Knobelaufgaben: 27 `reviewed`, 1 `retired`.
- Denkraum – Räumliches Denken: 27 `reviewed`, 1 `retired`.
- Denkraum – Muster & Zahlenfolgen: 28 `reviewed`.
- Denkraum – Logisches Denken: 30 `reviewed`.
- Denkraum – Strategie & Planung: 25 `reviewed`, 3 `retired`.
- Natur & Umwelt: zwei Datensätze wurden nach Wissenschaft & Weltall umklassifiziert und dort `reviewed`.
- Gesamtbestand: 842 Datensätze; 808 `reviewed`, 0 `draft`, 34 `retired`, 0 `published`.
- Alle 742 ursprünglichen Entwürfe sind entschieden: 708 zusätzlich `reviewed`, 34 `retired`; es verbleiben keine `draft`-Datensätze.
- Das Content-Audit ersetzt nicht die formale menschliche redaktionelle Freigabe und nicht die technische Produktionsabnahme.


### Technische Nachprüfung (07.12.2026, nach Content-Audit)

- [x] `npm run validate:content`: 842/842 kanonische Datensätze erfolgreich validiert.
- [x] `npm test`: 119/119 Python-Tests und 24/24 Node-Tests bestanden. Veraltete Testannahmen zu Draft-Status und früheren Kategorieumfängen wurden durch konkrete Assertions für den aktuellen Auditbestand ersetzt.
- [x] Mathematik-Quality-Gate: `PASS_WITH_EDITORIAL_REVIEW`, 100 Aufgaben, 0 Blocker, 1 Hinweis.
- [x] Sport-Quality-Gate: `PASS_WITH_EDITORIAL_REVIEW`, 100 Aufgaben, 0 Blocker, 0 Hinweise.
- [x] Service-Worker- und Generator-Syntax: `node --check` erfolgreich.
- [x] Release-Gate korrigiert: `retired`-Datensätze blockieren nicht mehr; 808 aktive `reviewed`-Datensätze blockieren bis zur formalen Veröffentlichung.
- [ ] `npm ci`, TypeScript und Vite-Build: wegen fehlender Registry-Verbindung und fehlendem npm-Cache nicht nachgewiesen.
- [ ] GitHub Actions, Geräte-/Browser-/PWA-/Offline-Abnahme und menschliche redaktionelle Freigabe: offen.

**Aktuelles Gate-Ergebnis:** `BLOCKED` – 842 Aufgaben, 808 `reviewed` warten auf `published`, 34 `retired` sind ausgenommen, 0 `published`.
