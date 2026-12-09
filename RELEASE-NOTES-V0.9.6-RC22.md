# Nexoria V0.9.6-RC22 – Tab „Lernen“: Deutsch · Klasse 4 · Zeitformen

**Stand:** 09.12.2026  
**Basis:** RC21

## 1. Vorgabe

**Vorgabe des Projektinhabers (09.12.2026):** Erstes Thema für den Tab „Lernen“ ist Deutsch, Zeitformen, 4. Klasse. Für den ganzen Tab gilt der Rahmenlehrplan des Landes Brandenburg.

**Grundlage**
- Rahmenlehrplan für die Jahrgangsstufen 1–10 Berlin-Brandenburg, Teil C Deutsch (amtliche Fassung, Stand 28.02.2024). In Brandenburg gilt er ab dem Schuljahr 2024/2025 für die Jahrgangsstufen 1 bis 10.
- Die Jahrgangsstufen 3–4 entsprechen dort der Niveaustufe C. Für das Thema gelten in dieser Stufe drei Standards aus dem Bereich „Zeitliche Abfolgen und grammatische Tempora untersuchen und anwenden“:
  - Verben in der passenden Personalform bilden;
  - verschiedene Tempora von Verben unterscheiden;
  - zeitliche Abfolgen mit passenden Konjunktionen bzw. Adverbien darstellen.
- Die Fachbegriffe der Niveaustufe C sind: Grundform, Personalform, Gegenwart/Präsens, Vergangenheit/Präteritum, Perfekt, Zukunft/Futur.
- Nicht aufgenommen sind Inhalte höherer Stufen: Plusquamperfekt (Niveaustufe D) und Futur II (höhere Stufen). Auch der Begriff „Partizip“ fehlt, weil ihn die Niveaustufe C nicht nennt. Die Einheit spricht stattdessen von der „ge-Form“.
- Grammatische Aussagen sind mit grammis des Leibniz-Instituts für Deutsche Sprache abgeglichen: Tempus, Formenbestand des Tempussystems und Hilfsverb (haben/sein).

## 2. Die Lerneinheit

**Erklärteil (7 Karten)**
1. Was ist eine Zeitform? (Grundform und Personalform)
2. Präsens (Gegenwart)
3. Präteritum (Vergangenheit), mit regelmäßigen und unregelmäßigen Formen
4. Perfekt, mit „haben“ oder „sein“
5. Futur (Zukunft), mit dem Hinweis, dass „Ich werde zehn.“ kein Futur ist
6. Zeitliche Abfolgen: zuerst, dann, danach, zum Schluss; bevor, während, als
7. Auf einen Blick: „spielen“ in allen vier Zeitformen

**Übungen (42)**
- Bereiche:
  - Grundform und Personalform: 4
  - Zeitformen erkennen und verwenden: 16
  - Formen bilden, einschließlich „haben“ oder „sein“ und der Bildung des Perfekts: 11
  - Sätze umformen: 3
  - Signalwörter und Fachbegriffe: 3
  - Zeitliche Abfolgen: 5
- Aufgabentypen: 26 Auswahl, 11 Kurzantwort, 3 Zuordnung, 2 Sortieren.
- Schwierigkeit: 17 leicht, 20 mittel, 5 schwer.
- Jede Übung hat zwei gestufte Hinweise, eine kindgerechte Erklärung und ein Lernziel. Das Lernziel erscheint erst nach dem Beantworten.

**Redaktionsprüfung beim Erstellen**
- Jede Übung ist fachlich, didaktisch, auf Antwortlogik, auf Dubletten und technisch geprüft.
- Sätze, die zwei Zeitformen zulassen, sind vermieden, etwa Präsens mit „morgen“. Wo es um Präteritum oder Perfekt geht, entscheidet die Verbform, nicht das Signalwort; eine eigene Aufgabe übt genau das („Gestern sind wir ins Kino gegangen.“).
- Bei den Sortieraufgaben ergibt sich die Reihenfolge eindeutig aus dem Inhalt. „Dann“ und „danach“ allein legen sie nicht fest. Ein erster Entwurf (Emmas Morgen) ließ zwei Reihenfolgen zu und wurde deshalb umgeschrieben.
- Antwortlängen sind ausgeglichen. Die richtige Antwort ist in 5 von 26 Auswahlaufgaben die längste; nach Zufall wären es etwa 6,5.
- Satzumformungen sind Auswahlaufgaben mit typischen Fehlern als Ablenker („geesst“, „fliegte“, „bin … gegessen“). Freitext ist für ganze Sätze zu fehleranfällig, und das Quality Gate lässt bei Kurzantworten höchstens zwei Wörter zu.
- Quellen jeder Übung sind der Rahmenlehrplan und eine grammis-Seite. Sie bleiben intern, wie in RC21 festgelegt.

## 3. Oberfläche

- **Übersicht:** Lerneinheiten nach Fach gruppiert. Jede Karte zeigt Klassenstufe, Zahl der Erklärkarten und Übungen und wie viele Übungen schon einmal richtig gelöst wurden.
- **Lerneinheit:** Umschalter „Erklärung“ / „Üben“. Der Erklärteil endet mit „Jetzt üben“.
- **Üben:**
  - Runden mit 10 Aufgaben; Übungen, die noch nie richtig gelöst wurden, kommen zuerst.
  - Nach der Runde: „Falsche Aufgaben wiederholen“, „Neue Übungsrunde“ oder zurück zur Erklärung.
  - Sortieraufgaben werden mit Pfeiltasten bedient und starten nie in der richtigen Reihenfolge.
- **Lernstand:** liegt nur auf dem Gerät (`localStorage`, Schlüssel `nexoria.lernen.v1`), getrennt von der Lernhistorie der Wissenswelten. „Alle Daten zurücksetzen“ im Profil löscht ihn mit.
- **Navigation:** Die Adresse enthält Einheit und Ansicht (`?unit=deutsch-4-zeitformen&view=ueben#lernen`), die Zurück-Taste des Browsers funktioniert.
- **Offline:** Der Service Worker lädt das Einheitenverzeichnis und alle Dateien jeder Einheit vorab.
- **Fokus:** Die Tastatur- und Screenreader-Führung entspricht den Wissenswelten: Titel, Rückmeldung und Ergebnis erhalten den Fokus. Nach „Zurück zur Übersicht“ landet der Fokus auf der Karte der verlassenen Einheit.

## 4. Technik

- **Inhaltsschema 1.5** (`schemas/content-1.5.schema.json`): ergänzt die Domain `learning`. Quellen sind dort wie bei Wissensaufgaben Pflicht.
- **Kategorie:** `learning.deutsch-4-zeitformen` in der Kategorie-Registry.
- **Dateien:**
  - `public/content/learning/units.json`
  - `public/content/learning/deutsch-4-zeitformen/unit.json`
  - `public/content/learning/deutsch-4-zeitformen/tasks.json`
  - Spiegel unter `content/learning/`
- **Geänderte Skripte:**
  - `validate:content` und `release:gate` prüfen die Lerneinheit mit.
  - Der Deployment-Sanitizer lässt `learning/units.json`, `learning/*/unit.json` und `learning/*/tasks.json` zu.
  - `generate-sw.mjs` liest das Einheitenverzeichnis.
- **Gemeinsame Strukturprüfung:** `isPublishedContentTask` in `knowledgeContent.ts` prüft jetzt Wissens- und Lernaufgaben.
- **Behobener Fehler beim Testen:** Beim Wechsel zur nächsten Übung konnte für einen Moment noch die Reihenfolge der vorigen Sortieraufgabe zu sehen sein. Die Eingaben werden jetzt vor dem Zeichnen zurückgesetzt.

## 5. Tests und Prüfungen

- **Neue Tests** (`tests/test_rc22_learning_tab.py`, 7 Tests):
  - Verzeichnis und Einheiten stimmen überein.
  - Domain, Schema und IDs sind korrekt.
  - Jede Übung hat einen Prüfvermerk und den Rahmenlehrplan als Quelle.
  - Niveaustufe C ist eingehalten: alle Fachbegriffe vorhanden, kein Plusquamperfekt, kein Futur II.
  - Die Dateien werden ausgeliefert und offline vorgeladen.
  - Das Lernziel erscheint erst nach dem Beantworten.
  - Ein vollständiger Reset löscht den Lernstand.
- **Angepasste Tests:**
  - Bestandszahlen: 850 veröffentlicht, 884 Datensätze, 13 Dateien.
  - Der RC15-Test für den Platzhalter prüft jetzt die Unabhängigkeit des Tabs.
- **Ergebnisse:**
  - Python 165/165 und Node 35/35 bestanden.
  - Schema-Validierung bestanden, Produktions-Gate PASS.
  - Quality Gates: 8/8 ohne Blocker (7 Wissenswelten und die Lerneinheit).
- **Browser (Chromium):**
  - Ende-zu-Ende-Test des Tabs mit 97 Einzelprüfungen: Übersicht, Erklärung, Übungsrunde, falsche Antwort, Wiederholung, Lernstand, Zurück-Navigation, offline und Breite 390 px.
  - Alle 42 Übungen sind mit der hinterlegten Lösung lösbar.
  - Geräte- und Offline-Test, PWA-Manifest und Tastaturtest (jetzt auch mit dem Tab „Lernen“) bestanden.
  - axe-core findet 0 Verstöße, auch in Übersicht, Erklärung, Übung mit Hinweis und Rückmeldung des Tabs.
- Die Protokolle liegen in `docs/verification/RC22/`. Die Werkzeuge liegen in `docs/verification/RC22/werkzeuge/`, darunter auch das Erzeugungsskript der Einheit.

## 6. Offen

- Den Tab „Lernen“ einmal auf dem iPhone ansehen (Checkliste in `docs/ARBEITSSTAND.md`, Schritt 4).
- Weitere Lerneinheiten, sobald der Projektinhaber Fach, Thema und Klassenstufe nennt.
