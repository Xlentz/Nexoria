# Nexoria – Arbeitsstand und Übergabe

**Stand:** 13.12.2026 · Version 0.9.6-rc.31

Diese Datei ist der Einstiegspunkt für jede neue Arbeitssitzung, auch mit Claude. Sie fasst zusammen, wo das Projekt steht, was offen ist und wie Erweiterungen ablaufen. Die verbindlichen Arbeitsregeln stehen in `CLAUDE.md`, der Prüfablauf für Aufgaben in `docs/REDAKTIONSPROZESS.md`.

## 1. Aktueller Stand

**Bestand**
- 1011 veröffentlichte Aufgaben (808 in Wissen und Denken, 203 im Tab „Lernen“), 39 ausgemustert (`retired`).
- 7 Wissenswelten mit je etwa 100 Aufgaben:
  - Natur & Umwelt
  - Zahlen & Mathematik
  - Geschichte & Welt
  - Wissenschaft & Weltall
  - Technik & Digitales
  - Sport & Bewegung
  - Sprache & Kommunikation
- 5 Denkbereiche:
  - Logik
  - Muster & Reihen
  - Räumliches Denken
  - Strategie & Planung
  - Knobelaufgaben
- Tab „Lernen“ (seit RC22): eigenständige schulische Lerneinheiten nach dem Rahmenlehrplan Berlin-Brandenburg, ohne Bezug zu Wissenswelten und Denkraum.
  - Aufbau (seit RC24): zuerst die Fächer, dann die Lerneinheiten des Fachs, gruppiert nach Klassenstufe, dann die Einheit. Adressen: `?fach=deutsch#lernen` für ein Fach, `?unit=<id>#lernen` für eine Einheit. Ein neues Fach erscheint automatisch, sobald eine Einheit mit diesem `subject` in `units.json` steht; das Symbol kommt aus `SUBJECT_ICONS` in `src/features/academy/LearningPage.tsx`.
  - Deutsch · Klasse 4 · Zeitformen des Verbs: 7 Erklärkarten, 73 Übungen (Niveaustufe C: Grundform und Personalform; 15 Präsens, 16 Präteritum, 19 Perfekt, 13 Futur, 10 Vergleich). Zeitliche Abfolgen („zuerst“, „zum Schluss“) sind bewusst nicht enthalten, weil sie nicht zu den Verbformen passen (Rückmeldung des Projektinhabers); sie können eine eigene Einheit werden.
  - Deutsch · Klasse 4 · Die vier Fälle (seit RC25): 7 Erklärkarten, 64 Übungen (13 Fragen und Überblick, 12 Nominativ, 13 Genitiv, 13 Dativ, 13 Akkusativ). Den Fall bestimmt man über die Frage mit dem Verb. Bewusst nicht enthalten: Fälle nach Präpositionen und der Fachbegriff „Kasus“.
  - Deutsch · Klasse 4 · Satzglieder (seit RC25): 6 Erklärkarten, 66 Übungen (13 Umstellen, 13 Subjekt, 13 Prädikat, 13 Satzergänzungen, 14 Satzkern). Begriffe wie im Schulbuch des Projektinhabers: Satzkern = Subjekt + Prädikat, alle anderen Satzglieder sind Satzergänzungen (Wem? Wen oder was? Wo? Wohin? Wann?). „Objekt“, „Orts-“ und „Zeitangabe“ stehen nur als Hinweis auf einer Erklärkarte; Umstellprobe, Attribut und Adverbialbestimmung als Fachbegriffe gehören zu Niveaustufe D. Sortieraufgaben legen den Satzanfang fest, damit genau eine Reihenfolge richtig ist.
  - Jede Einheit hat einen Erklärteil und Übungsrunden mit 10 Aufgaben. Noch nicht gelöste Aufgaben kommen zuerst; jede Runde zieht reihum aus allen Themen der Einheit (`topicId`), hier also aus allen Zeitformen. Falsche Aufgaben lassen sich direkt wiederholen.
  - Der Lernstand liegt getrennt von der Lernhistorie der Wissenswelten im Browser (`localStorage`, Schlüssel `nexoria.lernen.v1`). „Alle Daten zurücksetzen“ im Profil löscht ihn mit.

**Oberfläche (seit RC26)**
- Startseite (`src/features/start/StartPage.tsx`): Begrüßung, „Weitermachen“, drei Bereichskarten (Wissen, Denken, Lernen) mit Umfang und Fortschritt, kurzer Lernstand mit Link ins Profil. Die Zahlen kommen aus dem Katalog und `units.json`; neue Wissenswelten, Denkbereiche oder Lerneinheiten erscheinen dort automatisch.
- Denkwerkstatt (seit RC28): Die Aufgaben laufen weiter in fester Reihenfolge (Leicht → Mittel → Schwer). Nach jeder Antwort wird der Fortschritt je Denkbereich gespeichert (`src/features/logic/thinkingProgress.ts`, `localStorage`-Schlüssel `nexoria.denken.v1`: nächste Aufgabe als ID, Zahl beantwortet und richtig). Fortsetzen über die ID, damit geänderte Aufgabenlisten nicht verrutschen. `?bereich=<id>#denken` öffnet einen Bereich direkt. Nach dem letzten Rätsel und bei „Alles zurücksetzen“ wird der Fortschritt gelöscht.
- Teilen (seit RC29, `src/services/shareApp.ts`, `src/components/ShareApp.tsx`): Abschnitt „Nexoria teilen“ im Profil und Knopf auf der Startseite. Nutzt das Teilen-Menü des Geräts (`navigator.share`), sonst die Zwischenablage. Geteilt wird die Startadresse der App (`BASE_URL`), ohne Parameter.
- Home-Bildschirm-Anleitung (seit RC31, `src/services/installApp.ts`, `InstallAppPanel` und `InstallAppHint` in `src/components/ShareApp.tsx`): Abschnitt „Auf den Home-Bildschirm“ im Profil unter „Nexoria teilen“ und aufklappbarer Hinweis auf der Startseite. Erkennt iPhone/iPad (auch iPadOS, das sich als Mac meldet), Android und Computer und zeigt die passenden Schritte zuerst; die anderen Geräte sind aufklappbar. Bietet der Browser die Installation an (`beforeinstallprompt`, Chrome/Edge), erscheint „Jetzt installieren“. Läuft die App bereits installiert (`display-mode: standalone` oder `navigator.standalone`), entfällt der Hinweis auf der Startseite. Hinweis im Text: Auf iPhone/iPad hat die Home-Bildschirm-App einen eigenen Speicher, der Lernstand aus Safari wird nicht übernommen.
- Profil (`src/features/profile/ProfilePage.tsx`): Über dich · Mein Lernstand (Wissen, Denken, Lernen aufklappbar, Lernhistorie) · Einstellungen · App und Updates · Alles zurücksetzen.
- Update-Suche (`src/services/appUpdate.ts`, `src/components/UpdateBanner.tsx`): `scripts/generate-sw.mjs` schreibt beim Build `dist/version.json` mit Version und Build (Name des Einstiegsskripts). Die App vergleicht diesen Build mit dem laufenden – beim Öffnen, beim Zurückkehren in die App (höchstens einmal pro Minute), alle 30 Minuten und wenn das Netz zurückkommt. Der Service Worker speichert `version.json` nie und fragt die Startseite immer beim Server nach (`no-cache`). Der Knopf „Nach Updates suchen“ prüft sofort und lädt eine neue Version direkt; ein Schleifenschutz verhindert wiederholtes Neuladen.

**Prüfstand**
- Jede veröffentlichte Aufgabe wurde von Claude redaktionell geprüft. Eine menschliche Freigabe ist nicht vorgesehen.
- Antwortlängen sind ausgeglichen. Ein Test stellt sicher, dass die richtige Antwort nicht auffällig oft die längste ist.
- Automatisch bestanden: Tests, Produktions-Gate, Build, Geräte-Emulation, Offline-Betrieb, WCAG 2.2 AA (axe-core), Tastatur- und Fokustest sowie PWA-Manifest.
- Quellen sind seit RC21 interner Rechercheleg: in jeder Aufgabe gespeichert, in der App nicht angezeigt. Stand der letzten Linkprüfung: 310 von 345 erreichbar, kein Link bekannt tot.
- Die GitHub-Actions-Läufe für RC18 bis RC29 waren erfolgreich.
- RC30 (Gedicht „Ein Weihnachtslied“) wurde am 13.12.2026 auf Wunsch des Projektinhabers vollständig zurückgezogen und aus der Historie von `main` entfernt. Die Nummer RC30 nicht wieder vergeben: Geräte, die RC30 kurz geladen hatten, haben noch den Offline-Speicher `nexoria-shell-0.9.6-rc.30`; eine neue Version mit diesem Namen würde veraltete Dateien behalten. Urheberrechtlich geschützte Gedichte oder Texte nicht in die öffentliche App übernehmen.
- Update per Knopf auf dem iPhone bestätigt (RC26 → RC27, 10.12.2026).
- Eintippaufgaben (seit RC27): Die Lösung hat höchstens zwei Wörter (Vorgabe des Projektinhabers nach dem Test im Denkraum). Längere Lösungen werden enger gefragt oder als Auswahlaufgabe gestellt; `tests/test_rc27_short_answers.py` prüft das.
- Tab „Lernen“ auf dem iPhone online und offline getestet (09.12.2026, RC22). Befunde (eine unpassende Aufgabe, zu wenig Perfekt/Futur) in RC23 behoben. Nach dem Test von RC23: eine zu abstrakte Aufgabe und der Wunsch nach Gliederung nach Fächern, beides in RC24 umgesetzt.
- Gerätetest auf dem iPhone am 09.12.2026 abgeschlossen: Safari, Home-Bildschirm-App und Offline-Betrieb funktionieren. Die beiden Befunde (Home-Bildschirm-App zeigte 404, Lernziel verriet die Lösung) sind in RC20 behoben.
- Ein VoiceOver-Test ist nach Entscheidung des Projektinhabers nicht erforderlich. Die Tastatur- und Fokussteuerung ist automatisch geprüft.

**Verlauf**
Die Release-Notes RC13 bis RC29 und RC31 liegen im Hauptordner. Die Prüfprotokolle liegen in `docs/verification/<RC>/`.

## 2. Offene Punkte

- [ ] Weitere Lerneinheiten für den Tab „Lernen“, sobald der Projektinhaber Fach, Thema und Klassenstufe nennt
- [ ] Home-Bildschirm-Anleitung (RC31) einmal auf dem iPhone nachvollziehen

### Checkliste für den Gerätetest (iPhone oder iPad, etwa 10 Minuten)

Nach größeren Änderungen an Oberfläche, Offline-Betrieb oder App-Installation erneut durchgehen. Schritt 7 (VoiceOver) ist optional.

1. Die Website in Safari öffnen. Wissen, Denken und Profil antippen: Alles muss lesbar sein, ohne seitliches Verrutschen.
2. Eine Wissenswelt öffnen und drei Aufgaben beantworten. Einen Hinweis aufdecken.
3. In der Denkwerkstatt einen Bereich starten und eine Aufgabe lösen.
4. Im Tab „Lernen“ eine Lerneinheit öffnen, die Erklärung durchblättern und eine Übungsrunde spielen, auch eine Sortieraufgabe.
5. Teilen → „Zum Home-Bildschirm“. Die App vom Home-Bildschirm starten.
6. Flugmodus einschalten, die App neu starten und eine Wissenswelt sowie die Lerneinheit öffnen. Beides muss offline funktionieren.
7. Optional: Einstellungen → Bedienungshilfen → VoiceOver einschalten. Eine Aufgabe beantworten: Nach „Antwort prüfen“ muss VoiceOver „Richtig beantwortet“ oder „Noch nicht richtig“ vorlesen.
8. Abweichungen notieren (Screenshot genügt) und in der nächsten Sitzung nennen.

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

### Neue Lerneinheit im Tab „Lernen“

1. Grundlage ist der aktuell gültige Rahmenlehrplan Berlin-Brandenburg für das Land Brandenburg (Teil C des Fachs). Die passende Niveaustufe zur Klassenstufe heraussuchen (z. B. Jahrgangsstufen 3/4 = Niveaustufe C) und nur Inhalte dieser Stufe aufnehmen. Standards und Fachbegriffe der Stufe im Feld `curriculum` der Einheit nennen.
2. Dateien anlegen:
   - `public/content/learning/<fach>-<klasse>-<thema>/unit.json`: Erklärkarten (Titel, Text, Beispiele, Tipp), `curriculum`, `sources`, `review`.
   - `public/content/learning/<fach>-<klasse>-<thema>/tasks.json`: Übungen im Schema 1.5 mit `domain: "learning"`.
   - Eintrag in `public/content/learning/units.json` (Anzahl Karten und Übungen müssen stimmen, ein Test prüft das).
   - Kategorie `learning.<fach>-<klasse>-<thema>` in `public/content/registry/category-registry.json`.
   - Neue `tasks.json` in `validate:content` (`package.json`) eintragen.
3. Sprache und Fachbegriffe an der Klassenstufe ausrichten; nur Fachbegriffe verwenden, die der Rahmenlehrplan für die Stufe vorsieht. Jede Übung muss erkennbar zum Titel der Einheit passen.
   - Aufgaben konkret stellen: Das Kind bekommt einen echten Satz oder eine Form, die es selbst bestimmt oder bildet. Keine Fragen danach, wie eine unbekannte Person spricht oder was sie „meistens“ tut (Rückmeldung des Projektinhabers zu RC23).
   - Die Übungen über `topicId` in Themen gliedern (z. B. je Zeitform). Die Übungsrunden mischen reihum aus allen Themen; jedes Thema braucht genug Übungen (Richtwert: mindestens 12) und mehrere Aufgabentypen.
4. Jede Übung wie oben redaktionell prüfen. Quellen: Rahmenlehrplan plus eine fachliche Quelle (bei Deutsch z. B. grammis des IDS).
5. Kurzantworten höchstens zwei Wörter; Satzumformungen als Auswahlaufgabe mit typischen Fehlern als Ablenker.
6. Den Mirror ergänzen (`content/learning/…`, gleiche Dateien wie in `public/content/learning/`) und `npm run check:content-mirror` ausführen.
7. Im Browser prüfen: `docs/verification/RC31/werkzeuge/lernen-alle-loesbar.cjs` löst jede Übung aller Einheiten mit der hinterlegten Lösung. In `lernen-e2e.cjs` die erwarteten Zahlen der Fachseite (Einheiten, Übungen) anpassen.

Die Erzeugung der Einheiten ist als Skript festgehalten: `build_learning_unit.py` (Zeitformen) sowie `learning_lib.py` mit `build_unit_faelle.py` und `build_unit_satzglieder.py` in `docs/verification/RC31/werkzeuge/`. Für eine neue Einheit `learning_lib.py` nutzen (deterministische IDs, Prüfungen auf doppelte Aufgaben, Kurzantworten mit höchstens zwei Wörtern, Fragen mit höchstens 28 Wörtern). Neue Ordner unter `public/content/learning/` von Hand nach `content/learning/` kopieren; `sync:content` übernimmt nur vorhandene Dateien. Maßgeblich sind aber die JSON-Dateien; das Skript nicht erneut über geänderte Inhalte laufen lassen.

### Neues Release

1. Version in `package.json`, `package-lock.json` und `public/sw.js` (`CACHE_NAME`) erhöhen. `npm run build` schreibt `public/sw.js` neu (mit Build-Dateinamen); danach `git checkout public/sw.js` und nur `CACHE_NAME` anpassen. Ändert sich `scripts/generate-sw.mjs`, die Code-Änderung auch in `public/sw.js` nachziehen.
2. Prüfprotokolle nach `docs/verification/<RC>/` legen. Werkzeuge dafür liegen in `docs/verification/RC31/werkzeuge/`:
   - `geraete-und-offline-test.cjs`: Geräte-Emulation und Offline-Test, mit Playwright gegen `npm run preview`
   - `barrierefreiheit-axe.cjs`: WCAG-Prüfung mit axe-core
   - `quellenlinks-pruefen.py`: Erreichbarkeit aller Quellen (gelegentliche Wartung, kein Release-Kriterium)
   - `tastatur-test.cjs`: Tastaturbedienung und Fokussteuerung
   - `pwa-manifest-test.cjs`: Startadresse und Icons der Home-Bildschirm-App
   - `lernen-e2e.cjs` und `lernen-alle-loesbar.cjs`: Tab „Lernen“ von der Übersicht bis offline; jede Übung lösbar
   - `update-ablauf-test.cjs`: Update-Suche mit zwei Builds A und B (Anleitung im Kopf der Datei)
   - `denkraum-antwortfeld-test.cjs`: eine ganze Runde Logik mit den hinterlegten Lösungen, Antwortfeld
   - `teilen-test.cjs`: Nexoria teilen mit und ohne Teilen-Menü
   - `denkraum-weitermachen-test.cjs`: Fortschritt nach Schließen, Neuladen und von der Startseite; Von vorne; Abschluss löscht den Fortschritt
3. Release-Notes schreiben und README und `RELEASE-GATE-CHECKLIST.md` aktualisieren.
4. `SHA256-MANIFEST-<RC>.json` erzeugen; das alte Manifest entfernen.

## 4. Veröffentlichung

- Repository `Xlentz/Nexoria`, Branch `main`.
- Ein Push auf `main` startet `.github/workflows/deploy-pages.yml`. Der Workflow prüft und baut die App und veröffentlicht sie auf GitHub Pages. Schlägt eine Prüfung fehl, bleibt die alte Version online.
