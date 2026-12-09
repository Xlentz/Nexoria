# Nexoria V0.9.6-RC25 – Deutsch Klasse 4: Die vier Fälle und Satzglieder

**Stand:** 09.12.2026  
**Basis:** RC24

## 1. Auftrag

Der Projektinhaber hat zwei neue Themen für den Tab „Lernen“ genannt, beide Deutsch, Klasse 4, Land Brandenburg. Vorlage waren zwei „Merke dir“-Kästen aus dem Schulbuch:

1. **Die vier Fälle:** Nomen stehen in vier Fällen; nach jedem Fall kann man fragen (Nominativ – Wer oder was?, Genitiv – Wessen?, Dativ – Wem?, Akkusativ – Wen oder was?).
2. **Satzglieder:** Ein Satz besteht aus Satzgliedern. Subjekt und Prädikat bilden den Satzkern, alle anderen Satzglieder sind Satzergänzungen (Wem? Wen oder was? Wo? Wohin? Wann?).

## 2. Abgleich mit dem Rahmenlehrplan

Grundlage ist der Rahmenlehrplan Berlin-Brandenburg, Teil C Deutsch, Niveaustufe C (Jahrgangsstufen 3/4).

| Einheit | Standard bzw. Fachbegriffe der Niveaustufe C | Bewusst nicht enthalten |
|---|---|---|
| Die vier Fälle | Fachbegriffe „Fall: Nominativ, Genitiv, Dativ, Akkusativ“, Artikel, Einzahl/Mehrzahl, Geschlecht | Fälle nach Präpositionen (z. B. „mit dem“), Fachbegriff „Kasus“ |
| Satzglieder | „Sätze umstellen“; „Subjekt, Prädikat (einteilig, mehrteilig) und Ergänzungen als Satzglieder identifizieren“; Fachbegriffe Satzglied, Satzkern, Subjekt, Prädikat, Objekt, Adverbialbestimmung (Ort, Zeit) | Umstell-, Weglass- und Ersatzprobe als Fachbegriffe, Attribut, Haupt- und Nebensatz (Niveaustufe D) |

Die Begriffe folgen dem Schulbuch („Satzergänzung“ statt „Objekt“ oder „Adverbialbestimmung“). Eine Erklärkarte nennt die anderen Bezeichnungen, damit Kinder sie aus anderen Büchern wiedererkennen.

Fachquellen: grammis (Leibniz-Institut für Deutsche Sprache), Lerneinheiten „Kasus“, „Satzglieder: Mitspieler im Satz“, „Subjekt“, „Objekte“, „Adverbialbestimmung“ und „Wortstellung“. Alle Seiten wurden beim Erstellen abgerufen und mit den Aussagen abgeglichen.

## 3. Die vier Fälle (64 Übungen, 7 Erklärkarten)

| Thema | Übungen | Beispiele |
|---|---:|---|
| Fragen und Überblick | 13 | Fall und Frage zuordnen, Formen von „der Hund“ in die Reihenfolge der Fälle bringen, „Wem helfe ich?“ statt „Wen helfe ich?“ |
| Nominativ | 12 | „Den Schlüssel hat Papa gefunden.“ – Was steht im Nominativ? |
| Genitiv | 13 | „Die Ohren des Hasen“, „Der Napf der Katze“ (Genitiv, nicht Dativ) |
| Dativ | 13 | „Ich danke ___ Lehrer.“, „den Kindern“ in der Mehrzahl |
| Akkusativ | 13 | „Die Katze fängt die Maus.“ – beide mit „die“, erst die Frage zeigt den Fall |

- Erklärkarten: Was sind Fälle?, je eine Karte pro Fall, „So findest du den Fall“ (Verb suchen, Frage bilden, Fragewort zeigt den Fall), Überblick mit allen Artikelformen.
- Wo Artikel in zwei Fällen gleich aussehen („die Katze“ im Nominativ und Akkusativ, „der Katze“ im Genitiv und Dativ), ist die Aufgabe so gebaut, dass nur die Frage zum Verb den Fall eindeutig macht.

## 4. Satzglieder (66 Übungen, 6 Erklärkarten)

| Thema | Übungen | Beispiele |
|---|---:|---|
| Umstellen | 13 | Satzglieder zählen (2 bis 5), richtig umgestellten Satz finden, Satz mit „Im Sommer“ beginnen lassen |
| Subjekt | 13 | Subjekt nicht am Satzanfang: „Mir gefällt das Lied.“, Subjekt und Prädikat passen zusammen |
| Prädikat | 13 | einteilig und mehrteilig: „ruft … an“, „haben … gespielt“, „wird … regnen“ |
| Satzergänzungen | 13 | Wo? oder Wohin? („im Garten“ / „in den Garten“), Wem?, Wen oder was?, Wann? |
| Satzkern | 14 | Satzkern finden, Satz nur aus dem Satzkern, alle Satzglieder eines Satzes benennen |

- Sortieraufgaben legen den Satzanfang fest, damit genau eine Reihenfolge richtig ist. Bei Auswahlaufgaben zum Umstellen ist nur eine Option grammatisch richtig.

## 5. Redaktionsprüfung beim Schreiben

Jede Übung wurde beim Schreiben nach `docs/REDAKTIONSPROZESS.md` geprüft: fachlich, didaktisch, Antwortlogik, Dubletten, technisch.

- **Ablenker korrigiert:** Bei „Welche Form ist der Genitiv von ‚der Hund‘?“ stand zunächst „der Hunde“ als falsche Antwort. Das ist aber der Genitiv Plural und damit nicht eindeutig falsch. Ersetzt durch „der Hund“.
- **Dubletten:** Zwei gleichlautende Fragestellungen („Welcher Satz ist richtig?“) hat das Erzeugungsskript erkannt. Beide sind jetzt eindeutig formuliert.
- **Thema „Satzkern“:** Eine Kurzantwort ergänzt, damit jedes Thema mindestens drei Aufgabentypen hat.
- **Konkrete Aufgaben:** Wie seit RC24 vereinbart, arbeitet jede Übung mit einem echten Satz oder einer Form, die das Kind selbst bestimmt.
- **Antwortlängen:** Die richtige Antwort ist nicht auffällig oft die längste; der bestehende Test dafür besteht.

## 6. Technik

- Neue Dateien: `public/content/learning/deutsch-4-faelle/` und `deutsch-4-satzglieder/` (je `unit.json`, `tasks.json`), Spiegel unter `content/learning/`, Einträge in `units.json`, Kategorie-Registry und `validate:content`.
- Der Service Worker nimmt beide Einheiten automatisch in den Offline-Speicher auf.
- Die Oberfläche brauchte keine Änderung: Die Fachseite „Deutsch“ zeigt jetzt drei Einheiten unter „Klasse 4“.
- Erzeugungsskripte: `docs/verification/RC25/werkzeuge/learning_lib.py`, `build_unit_faelle.py`, `build_unit_satzglieder.py`.
- Barrierefreiheitsprüfung: Mit mehreren Karten auf der Fachseite meldete axe einmal zu wenig Kontrast (4,37:1). Ursache war die 0,22-Sekunden-Einblendung der Seite, während der gemessen wurde. Im fertigen Zustand liegt der Kontrast bei 4,93:1. Das Prüfskript wartet jetzt das Ende der Animationen ab.

## 7. Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Python-Tests | 175/175 bestanden (5 neue für RC25) |
| Node-Tests | 35/35 bestanden |
| Content-Schema, Spiegel, Produktions-Gate | bestanden, PASS (1011 veröffentlicht, 39 ausgemustert) |
| Quality-Gates Wissenswelten und Lerneinheiten | 10/10 ohne Blocker und Hinweise |
| TypeScript, Build | bestanden |
| Tab „Lernen“ Ende-zu-Ende | 302 Einzelprüfungen bestanden; alle 203 Übungen der drei Einheiten lösbar; jede der ersten fünf Runden mischt alle fünf Themen der Einheit; neue Einheiten offline nutzbar |
| Geräte-Emulation, Offline, PWA-Manifest | bestanden |
| Barrierefreiheit (axe, WCAG 2.2 AA) | 0 Verstöße, auch für „Die vier Fälle“ und „Satzglieder“ |
| Tastatur und Fokus | bestanden, kein Fokusverlust |

Protokolle: `docs/verification/RC25/`.
