# NEXORIA – Adaptive Learning Engine V1.0
**Technische und fachliche Implementierungsspezifikation**

- **Projekt:** Nexoria
- **Version:** 1.0
- **Stand:** 04.12.2026
- **Geltungsbereich der ersten Implementierung:** Wissen → Natur & Umwelt
- **Status:** Spezifikation zur Umsetzung freigegeben; Implementierung und Abnahme stehen aus
- **Grundlagen:** NEXORIA MASTER-REVISION V1.1; Schwierigkeitssteuerung-Ergänzung V1.2; Datenmodell-Ergänzung V0.2; App-Stand V0.3.5.1

---

## 1. Ziel und Abgrenzung

Die Adaptive Learning Engine wählt Aufgaben anhand des fach-/kategorienbezogenen Lernverlaufs aus. Sie soll weder auf eine einzelne Antwort überreagieren noch Lernende durch zu schnelle Steigerungen überfordern.

Die erste produktive Implementierung wird auf `knowledge.nature-environment` begrenzt. Die Engine wird als wiederverwendbares Modul entworfen; andere Wissenswelten, Denkbereiche und die Lernakademie werden erst nach erfolgreicher Pilotabnahme angeschlossen.

**Nicht Bestandteil von V1.0:**
- Spaced-Repetition-Plan mit langfristigen Fälligkeiten;
- zuverlässige Messung langfristiger Behaltensleistung;
- zeitbasierte Leistungsbewertung oder Geschwindigkeitspunkte;
- KI-generierte Aufgaben während der Laufzeit;
- adaptive Steuerung für Denken und Lernakademie;
- globale Kompetenzwerte, die verschiedene Kategorien vermischen.

Diese Funktionen bleiben mögliche spätere Erweiterungen gemäß Master-Revision V1.1.

## 2. Verbindliche Produktregeln

1. Profileinstellung `adaptive` ist der Standard für neue Profile und für Bestandsprofile ohne gespeicherten Wert.
2. Die Präferenz ist global; die adaptive Leistungsbewertung erfolgt jedoch getrennt je Wissenswelt bzw. Kompetenzbereich.
3. Die drei redaktionellen Schwierigkeitsstufen bleiben `easy`, `medium`, `hard`.
4. Die Schwierigkeitsstufe einer Aufgabe ist Content-Metadatum und wird durch die Engine nicht verändert.
5. Die Engine wählt nur aus vorhandenen, freigegebenen und für den Kontext geeigneten Aufgaben.
6. Alters-/Klassenstufen- und Inhaltsfreigaben sind harte Filter vor der Schwierigkeitsauswahl.
7. Eine einzelne Antwort darf keine normale Hoch- oder Herabstufung auslösen.
8. Eine Entscheidung darf höchstens eine Schwierigkeitsstufe verändern.
9. Frühere Versuche bleiben erhalten. Die Engine arbeitet mit Ereignissen und löscht keine Lernhistorie.
10. Ein manueller Modus setzt automatische Schwierigkeitsänderungen aus, löscht aber keine Leistungsdaten.
11. Fehlende Aufgabenbestände werden transparent behandelt; es werden keine Ersatzaufgaben erfunden.
12. Geschwindigkeit oder Antwortzeit darf in V1.0 nicht als negativer Leistungsfaktor verwendet werden.

## 3. Begriffe und Datenebenen

- **Aufgabe (`taskId`):** dauerhaft identifizierter Content-Datensatz.
- **Bearbeitungsereignis (`StoredTaskResult`):** ein abgeschlossener Antwortvorgang zu einer Aufgabe.
- **Gezielte Wiederholung:** ein erneuter Versuch, der über `retryOfResultId` mit dem ursprünglichen Ereignis verknüpft ist.
- **Kompetenzbereich (`competenceId`):** in V1.0 die stabile ID der Wissenswelt `knowledge.nature-environment`.
- **Aktuelles Niveau (`currentDifficulty`):** derzeitige adaptive Auswahlstufe für genau diesen Kompetenzbereich.
- **Präferenz (`difficultyPreference`):** globale Profileinstellung `adaptive`, `easy`, `balanced` oder `challenging`.

Die Engine darf nicht den globalen Gesamtlernstand als Ersatz für die Leistung in Natur & Umwelt verwenden.

## 4. Ereignisbewertung

Jedes abgeschlossene Aufgabenereignis erhält genau einen Outcome-Wert:

| Outcome | Bedeutung | Gewicht |
|---|---|---:|
| `correct_independent` | Richtig ohne Hinweis | 1,0 |
| `correct_supported` | Richtig mit mindestens einem Hinweis oder nach einem weiteren Antwortversuch | 0,6 |
| `incorrect` | Nach Abschluss weiterhin falsch | 0,0 |

Regeln:
- Ein Aufgabenereignis wird nur einmal je abgeschlossener Bearbeitung gespeichert.
- `attemptCount` zählt abgegebene Antwortversuche innerhalb dieser Bearbeitung, nicht Eingabeänderungen.
- `hintCount` zählt tatsächlich eingeblendete Hinweise.
- Bei mindestens einem genutzten Hinweis ist eine richtige Lösung `correct_supported`.
- Bei mehreren abgegebenen Versuchen ist eine richtige Lösung ebenfalls `correct_supported`.
- Falsche Bearbeitungen bleiben `incorrect`, unabhängig davon, ob Hinweise verwendet wurden.
- Eine gezielte Wiederholung bleibt als Ereignis gespeichert und über `retryOfResultId` verknüpft.

**Kalibrierungsregel für V1.0:** Gezielte Wiederholungen, die über `retryOfResultId` markiert sind, werden nicht in die reguläre Schwierigkeitskalibrierung eingerechnet. Sie bleiben für Lernhistorie und Lernstand relevant. Damit wird vermieden, dass eine unmittelbar erneut gestellte Aufgabe die Schwierigkeit künstlich hochstuft. Eine spätere Version kann den Lerntransfer zeitversetzt gesondert bewerten.

## 5. Adaptive Entscheidungslogik

### 5.1 Einstiegsniveau

- Neue Kompetenzbereiche beginnen auf `easy`.
- Bei fehlender oder nicht lesbarer Leistungsdatenbasis wird `easy` verwendet und ein technischer Hinweis protokolliert bzw. angezeigt.
- Ein vorhandener valider gespeicherter Kompetenzstand hat Vorrang vor dem Einstiegswert.
- Die Engine zeigt keine vermeintlich präzise Diagnose, solange die Mindestdatenmenge nicht erreicht ist.

### 5.2 Auswertungsfenster

- Ausgewertet werden die letzten acht geeigneten Ereignisse derselben `competenceId`.
- Gezielt wiederholte Ereignisse mit `retryOfResultId` werden ausgeschlossen.
- Die Ereignisse werden chronologisch ausgewertet; die neuesten Ereignisse bilden das aktuelle Fenster.
- Für eine reguläre Entscheidung müssen acht neue geeignete Ereignisse seit der letzten tatsächlichen Schwierigkeitsänderung vorliegen.
- Nach einer tatsächlichen Änderung wird das nächste reguläre Fenster neu aufgebaut. Derselbe Datensatz darf nicht mehrfach zu mehreren Hochstufungen führen.
- Vor der ersten Anpassung existiert noch kein Anker; die ersten acht geeigneten Ereignisse bilden das erste Fenster.

### 5.3 Reguläre Hochstufung

Eine Hochstufung erfolgt genau um eine Stufe, wenn alle Bedingungen erfüllt sind:

- acht neue geeignete Ereignisse seit der letzten Schwierigkeitsänderung;
- Durchschnittsgewicht des Fensters mindestens `0,80`;
- mindestens fünf Ereignisse `correct_independent`;
- aktuelle Stufe ist nicht bereits `hard`.

Beispiele:
- 8 selbstständig richtige Antworten: Hochstufung.
- 5 selbstständig richtige + 3 unterstützte richtige: Durchschnitt 0,85; Hochstufung.
- 4 selbstständig richtige + 4 unterstützte richtige: Durchschnitt 0,80, aber nur vier selbstständige Erfolge; keine Hochstufung.

### 5.4 Reguläre Herabstufung

Eine Herabstufung erfolgt genau um eine Stufe, wenn:
- acht neue geeignete Ereignisse seit der letzten Schwierigkeitsänderung vorliegen;
- der Durchschnitt des Fensters höchstens `0,40` beträgt;
- aktuelle Stufe nicht bereits `easy` ist.

### 5.5 Frühzeitige Entlastung bei Fehlerfolge

Eine frühzeitige Entlastung erfolgt, wenn:
- mindestens fünf neue geeignete Ereignisse seit der letzten Schwierigkeitsänderung vorliegen;
- die drei jüngsten geeigneten Ereignisse in Folge `incorrect` sind;
- aktuelle Stufe nicht bereits `easy` ist.

Die Stufe sinkt genau um eine Stufe. Diese Regel ist eine vorgezogene Schutzmaßnahme, keine zeitlich automatische Rückkehr. Eine erneute Anpassung benötigt neue Evidenz nach den oben genannten Regeln.

### 5.6 Halten

In allen anderen Fällen bleibt die aktuelle Stufe unverändert. Insbesondere:
- weniger als acht Ereignisse ohne erfüllte Entlastungsregel;
- hohe Quote, aber weniger als fünf selbstständige Erfolge;
- mittlere Leistung zwischen den Schwellen;
- nur eine einzelne falsche oder richtige Antwort.

### 5.7 Schutz vor Mehrfachanpassung

`lastAdjustmentResultId` bezeichnet das letzte Ereignis, das eine tatsächliche Stufenänderung ausgelöst hat. Reguläre Fenster zählen nur Ereignisse nach diesem Anker. Eine erneute Hochstufung kann daher nicht auf demselben Acht-Ereignis-Fenster basieren.

`lastAdjustmentAt` bleibt als Zeitstempel für Anzeige und Diagnose erhalten. Der ID-Anker ist für die eindeutige Fenstergrenze maßgeblich.

## 6. Manuelle Präferenzen

Die globale Profilpräferenz bleibt gemäß der bestätigten Produktergänzung:

| Präferenz | Auswahlverhalten |
|---|---|
| `adaptive` | Nutzt `currentDifficulty` aus der kompetenzbezogenen Engine |
| `easy` | Bevorzugt `easy`; `medium` nur als transparenter Fallback; `hard` wird nicht regulär ausgewählt |
| `balanced` | Bevorzugt `easy` und `medium`; `hard` nur gelegentlich als passende Herausforderung |
| `challenging` | Bevorzugt `medium` und `hard`; `easy` bleibt für Einstieg, Wiederholung oder Entlastung zulässig |

Für den Pilot gelten folgende deterministische Auswahlregeln:
- `easy`: alle geeigneten `easy`-Aufgaben zuerst; danach `medium`; keine `hard`-Aufgabe, solange eine geeignete Aufgabe mit niedrigerer Stufe verfügbar ist.
- `balanced`: `medium` und `easy` werden gemischt; höchstens eine `hard`-Aufgabe in acht aufeinanderfolgenden Aufgaben und nur, wenn passende niedrigere Stufen verfügbar und die Aufgabe alters-/inhaltsseitig freigegeben ist.
- `challenging`: `hard` und `medium` werden bevorzugt; `easy` wird nicht ausgeschlossen, wenn es als Einstieg oder gezielte Entlastung fachlich erforderlich ist.
- `adaptive`: geeignete Aufgaben der aktuellen adaptiven Stufe zuerst; bei leerem Bestand nächstliegende Stufe gemäß Fallback-Regel.

Die Reihenfolge innerhalb derselben Stufe wird zufällig gemischt. Zufall darf nicht die harten Filter umgehen.

**Wichtig:** Diese Präferenzen sind Auswahlprofile, keine Garantie, dass jeder Kategorie-Inhaltsbestand jede Stufe enthält.

## 7. Aufgabenfilter und Auswahlpipeline

Die Reihenfolge der Verarbeitung ist verbindlich:

1. Content-Paket laden und Schema validieren.
2. Nur Aufgaben der freigegebenen Kategorie und des zulässigen Veröffentlichungsstatus berücksichtigen.
3. Alters-/Klassenstufen- und sonstige Inhaltsfreigaben anwenden.
4. Bereits im aktuellen Durchlauf bearbeitete Aufgaben entfernen.
5. Gezielte Wiederholungen separat behandeln und nicht mit dem normalen Aufgabenpool vermischen.
6. Zielstufe anhand Präferenz und Kompetenzstand bestimmen.
7. Aufgaben gemäß Präferenz priorisieren.
8. Bei fehlendem Bestand kontrolliert auf die nächstliegende zulässige Stufe ausweichen.
9. Erst nach Filterung und Priorisierung zufällig innerhalb gleicher Priorität sortieren.

### 7.1 Altersfreigabe – offene technische Voraussetzung

Der aktuelle Profiltyp in V0.3.5.1 enthält Name, Avatar, Theme, Textgröße und Schwierigkeitspräferenz, aber kein Alter und keine Klassenstufe. Die Content-Aufgaben besitzen `ageRange`.

Damit kann die App derzeit keine nutzerbezogene Altersfreigabe sicher durchsetzen. V1.0 darf das Alter nicht erraten oder aus der Schwierigkeitspräferenz ableiten.

**Freigabebedingung für eine allgemeine Nutzung mit unterschiedlichen Altersgruppen:** Vor der Ausweitung auf weitere Nutzergruppen muss eine geeignete Alters-/Altersgruppen-Einstellung oder ein anderes verbindliches, datensparsames Freigabeverfahren beschlossen und implementiert werden. Bis dahin bleibt der Pilot auf einen redaktionell ausdrücklich freigegebenen Aufgabenbestand begrenzt; die Altersgrenzen sind bei der Content-Auswahl zu prüfen.

## 8. Datenmodell und Speicherung

### 8.1 Bestehende Ereignisstruktur

Die App V0.3.5.1 verwendet bereits:

```ts
type TaskOutcome =
  | 'correct_independent'
  | 'correct_supported'
  | 'incorrect';

type DifficultyLevel = 'easy' | 'medium' | 'hard';

interface StoredTaskResult {
  id: string;
  taskId: string;
  competenceId: string;
  difficulty: DifficultyLevel;
  outcome: TaskOutcome;
  attemptCount: number;
  hintCount: number;
  completedAt: string;
  modelVersion: 1;
  retryOfResultId?: string;
}
```

### 8.2 Kompetenzstatus erweitern

Für die Verhinderung wiederholter Anpassung auf demselben Fenster wird der Kompetenzstatus ergänzt:

```ts
interface StoredCompetencePerformance {
  competenceId: string;
  currentDifficulty: DifficultyLevel;
  consecutiveIncorrect: number;
  lastAdjustmentAt: string | null;
  lastAdjustmentResultId: string | null;
  performanceModelVersion: 2;
  updatedAt: string;
}
```

Migration:
- Bestehende Datensätze mit `performanceModelVersion: 1` bleiben erhalten.
- Fehlendes `lastAdjustmentResultId` wird als `null` behandelt.
- Bestehendes `currentDifficulty` bleibt erhalten.
- Ein unbekannter oder beschädigter Datensatz fällt kontrolliert auf `easy` zurück; der Fehler wird diagnostisch erfasst.
- Lernereignisse werden nicht gelöscht oder umgeschrieben.

### 8.3 Datenzugriff

Erforderliche Engine-Funktionen:
- Ereignisse einer `competenceId` chronologisch laden;
- gezielte Wiederholungen für die Kalibrierung ausschließen;
- neue Ereignisse seit `lastAdjustmentResultId` bestimmen;
- adaptive Entscheidung als reine Funktion berechnen;
- Kompetenzstatus erst nach erfolgreichem Speichern des Ereignisses aktualisieren;
- Fehler beim Lesen oder Speichern kontrolliert behandeln.

Die Entscheidungslogik gehört in `src/engine/`, nicht in React-Komponenten.

## 9. Ablauf nach jeder Antwort

1. Antwort bewerten.
2. Ergebnisereignis mit Aufgaben-ID, Kategorie, Schwierigkeits-Snapshot, Outcome, Hinweisen, Versuchen und Zeitstempel speichern.
3. Bei gezielter Wiederholung `retryOfResultId` setzen.
4. Für `adaptive` geeignete Ereignisse derselben Kompetenz laden.
5. Entscheidung anhand der versionierten Regeln berechnen.
6. Kompetenzstatus speichern, falls eine Änderung oder ein neuer Diagnosezustand erforderlich ist.
7. Für die nächste Aufgabe den aktualisierten Zielwert verwenden.
8. Innerhalb des verbleibenden Aufgabenpools die nächste geeignete Aufgabe priorisieren.
9. Keine Aufgabe innerhalb derselben Sitzung erneut ausgeben, sofern sie nicht ausdrücklich als gezielte Wiederholung gestartet wurde.

Ein Speicherfehler darf nicht als erfolgreiche adaptive Anpassung dargestellt werden. Die App darf weiter bedienbar bleiben, muss aber kenntlich machen, dass die Anpassung nicht dauerhaft gespeichert werden konnte.

## 10. Anzeige für Lernende

Die Anzeige bleibt kurz, neutral und transparent:
- „Aktuelles Lernniveau: Leicht / Mittel / Anspruchsvoll“
- „Entwicklung: Wird noch ermittelt“, solange die Mindestdatenmenge fehlt.
- „Nexoria passt die Schwierigkeit schrittweise an deine bisherigen Antworten an.“

Optional kann angezeigt werden:
- „Nächste Anpassung nach weiteren X auswertbaren Aufgaben.“

Nicht anzeigen:
- interne Prozentwerte als vermeintlich exakte Kompetenzdiagnose;
- beschämende Bewertungen;
- ungesicherte Aussagen wie „Du beherrschst das Thema vollständig“.

Wenn eine manuelle Präferenz aktiv ist, muss klar erkennbar sein, dass die automatische Stufenanpassung pausiert.

## 11. Automatisierter Testkatalog

### 11.1 Entscheidungslogik

| ID | Eingabe | Erwartung |
|---|---|---|
| AL-001 | Neues Kompetenzprofil ohne Daten | `easy`, keine Diagnose |
| AL-002 | 7 selbstständig richtige Ereignisse | keine Hochstufung |
| AL-003 | 8 selbstständig richtige Ereignisse | `easy` → `medium` |
| AL-004 | 5 unabhängig richtige + 3 unterstützte richtige | Hochstufung |
| AL-005 | 4 unabhängig richtige + 4 unterstützte richtige | halten |
| AL-006 | 8 Ereignisse mit Durchschnitt ≤ 0,40 auf `hard` | `hard` → `medium` |
| AL-007 | 5 neue Ereignisse seit Anpassung, letzte 3 falsch | eine Stufe Entlastung |
| AL-008 | Nur 2 neue Ereignisse seit Anpassung, letzte 2 falsch | halten |
| AL-009 | Einzelne falsche Antwort | halten |
| AL-010 | Einzelne richtige Antwort | halten |
| AL-011 | Derselbe Acht-Ereignis-Satz nach Hochstufung erneut ausgewertet | keine zweite Hochstufung |
| AL-012 | Neue acht starke Ereignisse nach Hochstufung | höchstens `medium` → `hard` |
| AL-013 | Bereits `easy`, schwache Ergebnisse | keine Stufe unter `easy` |
| AL-014 | Bereits `hard`, starke Ergebnisse | keine Stufe über `hard` |
| AL-015 | Gezielte Wiederholung mit `retryOfResultId` | nicht im Kalibrierungsfenster |
| AL-016 | Ereignisse aus anderer Kompetenz | keine Auswirkung |
| AL-017 | Ungültiger/fehlender Kompetenzstatus | kontrollierter Fallback auf `easy` |
| AL-018 | IndexedDB-Schreibfehler | keine falsche Erfolgsmeldung, verständlicher Hinweis |

### 11.2 Präferenz- und Auswahltests

| ID | Eingabe | Erwartung |
|---|---|---|
| SEL-001 | `adaptive`, aktuelles Niveau `medium` | `medium` zuerst |
| SEL-002 | `easy`, Bestand easy/medium/hard | easy, danach medium; hard ausgeschlossen solange niedrigere geeignete Aufgaben existieren |
| SEL-003 | `easy`, nur hard vorhanden | keine unzulässige Aufgabe; verständlicher leerer Zustand |
| SEL-004 | `balanced`, gemischter Bestand | easy/medium priorisiert; hard höchstens 1 von 8 |
| SEL-005 | `challenging`, gemischter Bestand | medium/hard priorisiert |
| SEL-006 | Keine Aufgaben in Zielstufe | nächstliegende zulässige Stufe |
| SEL-007 | Aufgabe außerhalb Alters-/Inhaltsfreigabe | wird vor Auswahl ausgeschlossen |
| SEL-008 | Aufgabe bereits in derselben Sitzung bearbeitet | wird nicht erneut ausgegeben |
| SEL-009 | Gleiche Prioritätsstufe | Reihenfolge darf zufällig variieren |
| SEL-010 | Fehlende Inhalte | keine erfundenen Aufgaben |

### 11.3 Integrations- und Regressionstests

- Bestehende Antwortprüfung für Single Choice, Kurzantwort, Ordering und Matching bleibt korrekt.
- Hinweise werden als Unterstützung korrekt gespeichert.
- Gezielte Wiederholung bleibt im Lernstand korrekt und in der Historie vollständig nachvollziehbar.
- Lernstand zählt pro Aufgabe das letzte Ergebnis; Historie enthält weiterhin alle Ereignisse.
- Profilpräferenz bleibt nach Neustart erhalten.
- Wechsel zu manuellem Modus stoppt automatische Anpassungen, löscht aber keine Ereignisse.
- Wechsel zurück zu `adaptive` nutzt den gültigen Kompetenzstatus weiter.
- Vollständiger Profilreset löscht Profil- und Lernsteuerungsdaten entsprechend der bereits freigegebenen Reset-Funktion.
- Offline-Nutzung und PWA-Verhalten bleiben erhalten.
- Alle bestehenden Regressionstests bestehen.

## 12. Abnahmekriterien für V0.4.0

V0.4.0 darf erst als fertig gemeldet werden, wenn:

1. Alle AL-, SEL- und Integrationsfälle automatisiert getestet sind.
2. Die Engine ausschließlich Natur & Umwelt steuert.
3. Die nächste Aufgabenauswahl nach jeder Antwort den aktuellen adaptiven Stand berücksichtigt.
4. Dieselbe Evidenz keine Mehrfach-Hochstufung auslöst.
5. Manuelle Präferenzen nach der bestätigten V1.2-Regel funktionieren.
6. Lernhistorie und Lernstand weiterhin korrekt bleiben.
7. Keine Alters-/Inhaltsfreigabe umgangen wird.
8. IndexedDB-Fehler kontrolliert behandelt werden.
9. TypeScript-Typecheck, Tests und Produktionsbuild erfolgreich sind.
10. Der iPhone-Praxistest mindestens einen stabilen Lernverlauf mit Hochstufung und einen mit Entlastung bestätigt.

## 13. Offene Punkte vor breiter Freigabe

- Alters-/Altersgruppeninformation fehlt derzeit im Profil. Altersfreigabe muss vor breiter Nutzung technisch gelöst werden.
- Die aktuelle Pilotdatei enthält 20 Aufgaben und ist als begrenzter Testbestand zu behandeln. Für aussagekräftige Praxistests sind ausreichend Aufgaben je Schwierigkeitsstufe erforderlich.
- Die aktuelle Implementierung speichert `attemptCount` derzeit als 1 und `hintCount` als 0/1. Das muss mit der Ereignisdefinition übereinstimmen oder gezielt erweitert werden.
- Die bisherige Implementierung ordnet den gesamten verbleibenden Aufgabenpool neu. Die finale Auswahlpipeline muss zusätzlich sicherstellen, dass Präferenz-Fallbacks und Altersfilter eingehalten werden.
- Die Schwellenwerte sind ein begründeter Startalgorithmus, keine empirisch validierte pädagogische Norm. Nach Tests mit realen Lernverläufen sind sie zu überprüfen.

## 14. Versions- und Änderungsregeln

- Algorithmusversion: `performanceModelVersion: 2`.
- Jede Änderung an Gewichtung, Fenstergröße, Schwellenwerten oder Fallbackregeln erfordert eine neue Algorithmusversion und passende Regressionstests.
- Historische Ereignisse bleiben unverändert.
- Eine neue Algorithmusversion darf bestehende Daten nur über eine explizite, getestete Migration interpretieren.
- Die App darf bei unbekannter Algorithmusversion nicht stillschweigend Ergebnisse umdeuten.

---

**Ende der Spezifikation V1.0**
