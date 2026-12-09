# Nexoria V0.9.6-RC15 – Restliche Audit-Punkte vom 08.12.2026

**Basis:** RC14
**Umfang:** Audit-Punkte 5, 7, 8, 9, 11 und alle niedrig eingestuften Punkte.

## Inhalte

Alle in RC15 inhaltlich geänderten Aufgaben (135 = 97 + 1 Längenausgleich, 27 Kurzantwort-Varianten, 10 Zuordnungen) haben eine erhöhte `contentVersion` und den Review-Eintrag „Nexoria RC15-Korrektur – Claude (Vier-Augen-Prüfung ausstehend)“. Eine menschliche Freigabe wurde nicht eingetragen. Die richtigen Antworten wurden in keiner Aufgabe verändert.

### Punkt 7 – Richtige Antwort an der Länge erkennbar
- Bei 97 Auswahlaufgaben, in denen die richtige Antwort klar die längste war (mindestens 40 % und 15 Zeichen länger als jede falsche), wurden die falschen Antworten neu formuliert: ähnlich lang und ausführlich, weiterhin eindeutig falsch.
- Dazu kommt eine Aufgabe mit umgekehrtem Muster: „Sprachmittlung“ war als einziger kurzer Fachbegriff erkennbar. Dieser Fall war auch der bisherige Hinweis des Quality-Gates für Sprache & Kommunikation.
- Ergebnis: Klar erkennbar längere richtige Antworten 97 → 0. Erkennbar längere (mindestens 20 % und 8 Zeichen) 175 → 99 von 621 (28 % → 16 %).
- Die grobe Kennzahl „richtige Antwort ist überhaupt die längste“ liegt bei 45 % (vorher 48 %). Die verbleibenden Fälle unterscheiden sich meist nur um wenige Zeichen. Ein vollständiger Ausgleich auf den Zufallswert von etwa 27 % würde weitere rund 170 Aufgaben betreffen und ist eine redaktionelle Aufgabe.
- Neue Regressionstests verhindern, dass klar erkennbare Fälle neu entstehen. Der Anteil erkennbar längerer richtiger Antworten darf 20 % nicht übersteigen.

### Punkt 8 – Kurzantworten zu streng
- Neuer gemeinsamer Antwortvergleich (`src/engine/answerMatching.js`) für Wissenswelten und Denkwerkstatt. Zuerst gelten die Regeln der Aufgabe, danach eine tolerante Form. Toleriert werden ein führender Artikel („der Mond“), Satzzeichen am Ende, Bindestriche zwischen Buchstaben („Kuiper-Gürtel“), Umlaut-Umschreibungen („Traegheit“), typografische Minuszeichen und Anführungszeichen sowie die Zahlwörter null bis zwanzig.
- Unterschiedliche Antworten bleiben unterschiedlich: „3“ ≠ „-3“, „der“ ≠ „die“, „abhängige“ ≠ „unabhängige Variable“ (durch Tests abgesichert).
- Zusätzlich wurden bei 27 Aufgaben echte Varianten ergänzt (z. B. „Erdmond“, „3. newtonsches Gesetz“, „nicht eindeutig“, „2 Kugeln“, „West“).
- Von ursprünglich 72 Aufgaben mit nur einer akzeptierten Schreibweise bleiben 45: 26 Zahlen oder Einzelbuchstaben und 19 eindeutige Einzelwörter (Namen, Farben, Fachbegriffe), für die der tolerante Vergleich greift.

### Punkt 9 – Leicht zu lösende Formate
- Sortieraufgaben starten nie mehr in der richtigen Reihenfolge (`shuffleAwayFromSolution`).
- Alle 10 Zuordnungsaufgaben mit nur 2 Paaren haben ein drittes, echtes Paar bekommen (z. B. RAM neben HDD/SSD, Router neben Client/Server, Verarbeitung neben Eingabe/Ausgabe). Raten gelingt jetzt mit 1 zu 6 statt 1 zu 2. Wo eine bestehende Beschreibung sonst auch zum neuen Paar gepasst hätte, wurde sie geschärft (WLAN gegenüber Bluetooth, Kompression gegenüber Verschlüsselung). Erklärungen und Hinweise wurden ergänzt.

### Punkt 5 – Zwei Inhaltsstände
- `public/content/` ist der maßgebliche Stand. `content/` ist jetzt ein exakter Spiegel davon (17 Dateien aktualisiert). Vorher wurde geprüft: `public/content/` war bei allen 58 abweichenden Versionen neuer, Fragen und Antworten unterschieden sich nirgends.
- `npm run sync:content` gleicht ab, `npm run check:content-mirror` prüft. Die Prüfung läuft auch im Workflow vor dem Build und als Regressionstest.
- Bestehende Tests in 10 Dateien hatten den veralteten Status `reviewed` in `content/` fest erwartet und wurden auf `published` angepasst.
- Die Batch-Ordner unter `public/content/…/batches/` sind historische Arbeitsstände und wichen schon in RC14 vom Hauptbestand ab. Sie werden nicht ausgeliefert und wurden nicht angeglichen.

## Code

### Punkt 11 – Datenverbrauch
- Der Build erzeugt `content/knowledge/catalog.json` (Anzahl, Typen, Schwierigkeitsstufen und IDs je Welt, etwa 40 KB bzw. 16 KB komprimiert). Die Wissen-Übersicht und die Startseite lesen nur noch diese Datei statt aller sieben Aufgabendateien (1,3 MB roh, etwa 185 KB komprimiert). Im Entwicklungsmodus ohne Katalog wird wie bisher aus den Aufgabendateien gerechnet.
- Inhalte werden mit `cache: 'no-cache'` statt `no-store` geladen. Unveränderte Dateien beantwortet der Server mit „304 Not Modified“ statt sie erneut zu senden, geänderte kommen immer frisch. Innerhalb einer Sitzung wird jede Datei nur einmal geladen (auch in der Denkwerkstatt).

### Niedrige Punkte
- **Denkwerkstatt:** Neuer Button „Runde beenden“ während einer Runde. Alle aufgedeckten Hinweise bleiben nummeriert sichtbar, auch nach dem Antworten. Eine falsch gewählte Antwort wird rot markiert wie in den Wissenswelten. Inhalte und Validierung liegen jetzt in `thinkingContent.ts`.
- **Tab „Lernen“:** Statt des Platzhalters zeigt die Lernakademie offene Fehler mit „Jetzt wiederholen“, eine Empfehlung für den nächsten Schritt (zuerst Welten mit offenen Fehlern, sonst die am wenigsten bearbeitete) und den Bearbeitungsstand je Wissenswelt und Denkbereich, jeweils mit direktem Einstieg.
- **Fehlerseite:** Jede Seite hat eine eigene Fehlergrenze innerhalb des App-Rahmens, die Navigation bleibt also sichtbar. Die äußere Grenze rät nicht mehr zum Bereichswechsel.
- **Lernhistorie:** Beide Historien-Dialoge (Start und Profil) zeigen den Aufgabentitel oder den Anfang der Frage. Die Inhalte werden erst beim Öffnen des Dialogs geladen.
- **Start im hellen Design:** Ein kleines Skript in `index.html` setzt Design und Textgröße vor dem ersten Zeichnen. Das dunkle Aufflackern entfällt.
- **Widerspruch in den Dokumenten:** RC13-Release-Notes und Release-Gate-Checkliste haben oben einen Hinweis bekommen, dass „0 published“ und „BLOCKED“ überholt sind. Die Historie selbst wurde nicht umgeschrieben.

## Nachweise (siehe `docs/verification/RC15/`)

- `npm run validate:content`, `npm run check:content-mirror`, `npm run release:gate` (PASS: published=808, retired=34): erfolgreich
- `npm test`: 143/143 Python-Tests, 35/35 Node-Tests
- `npm run typecheck`: 0 Fehler. `npm run build`: erfolgreich, Katalog mit 671 Wissensaufgaben, Cache `nexoria-shell-0.9.6-rc.15`
- Quality-Gates aller 7 Wissenswelten: 0 Blocker. 1 Hinweis (Mathematik: lange Fragestellung, schon vorher vorhanden). Der Sprach-Hinweis aus RC13 ist behoben.
- Browser-Prüfung (Chromium, Produktions-Build):
  - Die Wissen-Übersicht lädt nur `catalog.json`. Beim Öffnen einer Welt kommt genau deren Datei dazu.
  - Wiederholen-Button: „· 1“ (zurückgezogene Aufgabe nicht gezählt).
  - Die Lernhistorie zeigt Aufgabentitel.
  - Die Lernen-Seite zeigt offene Fehler, Empfehlung und Stand. „Weiterlernen“ öffnet die empfohlene Welt.
  - Denkwerkstatt: „Runde beenden“ vorhanden und wirksam, zwei Hinweise gleichzeitig sichtbar, falsche Antwort rot markiert.
  - Bei verzögertem App-Skript ist das helle Design schon gesetzt, bevor die App startet.
  - Desktop- und Handy-Darstellung der Lernen-Seite geprüft.

Nicht geprüft: der Lauf in GitHub Actions (erst nach dem Push sichtbar), echte iOS-/Safari-Geräte, die neue Fehlergrenze mit einem echten Seitenfehler (nur per Code und Test abgesichert).

## Hinweis zu RC14

Im RC14-Paket stand in `public/content/knowledge/geschichte-welt/CONTENT-QA-REPORT.json` ein falscher Dateipfad (`src/Nexoria/…`), weil der Quality-Gate aus dem falschen Ordner gestartet worden war. Alle QA-Berichte wurden in RC15 aus dem Projektordner neu erzeugt.

## Offen

- Redaktionelle Vier-Augen-Prüfung der 135 in RC15 und der 2 in RC14 geänderten Aufgaben.
- Weiterer Längenausgleich bei rund 170 Auswahlaufgaben, in denen die richtige Antwort knapp die längste ist.
- Test auf echten Geräten (iPhone/Safari, Touch-Sortieren, Offline/PWA-Update).
