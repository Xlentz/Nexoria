# Nexoria Denken – Muster & Reihen V0.1

**Version:** 0.1  
**Integration:** Nexoria V0.9.6 RC5  
**Status:** integrierter Testpilot, Inhalte `draft`  
**Redaktionelles Zielniveau:** Junior-Pilot (8–10 Jahre), analog zum ersten Denk-Pilot  
**Technische Grundlage:** Content-Schema 1.3 und vorhandene Denk-Engine

## 1. Ziel und Abgrenzung

Der Bereich trainiert das Erkennen, Fortsetzen, Vergleichen und Prüfen von Regeln in Folgen und Anordnungen. Er prüft keine externen Sachkenntnisse. Zahlen, Buchstaben, Symbole und Formen dienen als Träger der Muster.

Die sieben Unterthemen sind interne Inhaltscluster und keine zusätzlichen Navigationspunkte:

1. Zahlenfolgen
2. Buchstabenfolgen
3. Symbolreihen
4. Geometrische Muster
5. Regelmäßigkeiten erkennen
6. Fehler im Muster finden
7. Komplexe Musterregeln

Die Hauptzuordnung erfolgt nach der primär geprüften Fähigkeit. Unterthemen werden über stabile `topicId`- und `competenceId`-Werte abgebildet.

## 2. Umfang und Verteilung

- 28 Aufgaben, vier je Unterthema
- 16 Single Choice und 12 Kurzantworten
- Schwierigkeit: 10 `easy`, 10 `medium`, 8 `hard`
- Zielgruppe: Junior-Pilot; die Zielgruppe ist redaktionelle Einordnung und kein neues Content-Feld
- Alle Datensätze bleiben `draft`

## 3. Didaktische Regeln

- Eine Aufgabe prüft eine klar erkennbare Musterfähigkeit.
- Wenn eine Regel vorgegeben ist, wird sie in der Aufgabenstellung genannt.
- Bei offenen Folgen muss die intendierte Regel aus den Beispielen nachvollziehbar sein; Erklärungen legen die Regel offen.
- Komplexere Aufgaben können mehrere unabhängige Teilfolgen oder mehrere Merkmale kombinieren.
- Distraktoren bilden typische Fehlinterpretationen ab und müssen eindeutig falsch sein.
- Kurzantworten bleiben innerhalb der vorhandenen Engine bei höchstens zwei Wörtern bzw. einer knappen Zahlen-/Symbolantwort.
- Hinweise geben schrittweise Orientierung, ohne die Lösung unmittelbar zu nennen.
- Aufgaben verwenden ausschließlich die bereits unterstützten Typen `single-choice` und `short-answer`. Keine neue Antwortlogik wurde eingeführt.

## 4. Technische Integration

- Kategorie-ID: `thinking.patterns-sequences` (im Registry bereits vorhanden und aktiv)
- Datei: `public/content/logic/patterns-sequences/tasks.json`
- Content-Schema: 1.3
- IDs: neu generierte UUID-basierte Content-IDs; keine Überschneidung mit dem Logik-Pilot
- UI: Auswahl zwischen „Logik & Schlussfolgern“ und „Muster & Reihen“ in der bestehenden Denkseite
- Lernverlauf: bestehender `saveTaskResult`-Dienst; Kategorie, Topic, Kompetenz und Schwierigkeit werden unverändert mitgeschrieben
- Offline: neuer Inhalts-Pfad im Service-Worker-Precache-Generator ergänzt
- Bestehende Logik-Aufgaben und ihre IDs bleiben unverändert

## 5. Qualitätssicherung

- JSON-Schema- und Registry-Validierung: bestanden
- IDs und Antwortreferenzen: geprüft
- Single-Choice-Distraktoren: innerhalb jeder Aufgabe eindeutig
- Kurzantworten: Musterlösung in `acceptedAnswers`, maximal zwei Wörter
- Unterthemenbalance: vier Aufgaben je Unterthema
- Schwierigkeitsbalance: 10/10/8
- Exakte und semantische Dublettenprüfung: redaktionell geprüft; keine identischen Aufgaben festgestellt. Wiederkehrende Grundoperationen sind als abgestufte Übungsvarianten bewusst eingesetzt.
- Fachliche/algorithmische Lösbarkeit: redaktionell und mit gezielten Testfällen geprüft; keine empirische Lerngruppenvalidierung
- Technischer Laufzeittest auf iPhone/Browser: offen
- TypeScript-/Vite-Produktionsbuild: blockiert, da React-/Vite-Abhängigkeiten im Arbeitsverzeichnis fehlen

## 6. Offene Abnahme

RC5 ist ein integrierter Teststand, keine Produktionsfreigabe. Vor einer späteren Freigabe sind mindestens der vollständige Build, Browser-/iPhone-Test, Offline-Test und die Produktabnahme erforderlich. Die 28 Aufgaben bleiben bis dahin `draft`.
