# Nexoria Content Audit – Batch 26: Denkraum / Räumliches Denken

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Denkraum – Räumliches Denken, 28 Datensätze  
**Ergebnis:** 27 `reviewed`, 1 `retired`, 0 `draft`, 0 `published`.

## 1. Fachliche und geometrische Prüfung

- Drehungen von Pfeilen und Richtungswechsel: Winkel und Drehrichtung korrekt.
- Bemalte Würfel: Anzahlen für Eck-, Kanten-, Flächen- und Innenwürfel korrekt.
- Spiegelungen an x- und y-Achsen: Koordinaten und Richtungsumkehr korrekt.
- Ansichten von Würfelanordnungen: Vorderansicht, Draufsicht und Verdeckung korrekt unterschieden.
- Schatten: Richtung und Länge unter den ausdrücklich angegebenen Lichtmodellen korrekt.
- Koordinatenbewegungen, Sitzordnung und relative Positionen: Ergebnisse nachvollziehbar.
- Raster, Randfelder, Faltung und Würfelnetz: Lösungen geprüft; Netz A lässt sich ohne Überlappung zu einem Würfel falten.

## 2. Korrektur

Aufgabe `nexoria:thinking:dcc00344-3ed8-489d-8e5f-f53366521337` präzisiert die geometrische Anordnung von Lampe, Kugel und Wand. Erst die senkrechte Ausrichtung der Wand zur Lichtachse macht den kreisförmigen Schatten eindeutig.

## 3. Dublettenentscheidung

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:thinking:a4652154-ba94-4f81-a65e-b155950957ea` | `retired` | Die vollständige Verdeckung auf einer Sichtlinie wird anspruchsvoller in Aufgabe 16 geprüft. |

## 4. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- Antwortschlüssel und Kurzantworten geprüft.
- `review`-Objekte vollständig für `reviewed` und `retired` gesetzt.
- Keine Aufgabe auf `published` gesetzt.

## 5. Freigabegrenze

Batch 26 ist ein abgeschlossener redaktioneller Prüfblock. Er ersetzt weder die Prüfung der übrigen Denkraum-Bereiche noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
