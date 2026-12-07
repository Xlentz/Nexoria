# Nexoria Content Audit – Batch 25: Denkraum / Knobelaufgaben

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Denkraum – Knobelaufgaben, 28 Datensätze  
**Ergebnis:** 27 `reviewed`, 1 `retired`, 0 `draft`, 0 `published`.

## 1. Fachliche und logische Prüfung

Alle Aufgaben wurden unabhängig durchgerechnet bzw. anhand ihrer vollständigen Lösungslogik geprüft:

- Zahlenrätsel, Ziffernfolgen und mehrschrittige Rechenaufgaben: Lösungen korrekt.
- Kugel-/Münzwaagen: Strategien nutzen die jeweils zulässige Zahl von Wägungen und die gesicherte Annahme „genau eine Kugel/Münze ist schwerer“.
- Streichholzverteilungen: mögliche und unmögliche Ein-Zug-Verteilungen korrekt unterschieden.
- Schalter-/Glühlampenrätsel, Seilrätsel, Flussüberquerung und falsch beschriftete Kisten: Lösungswege funktionieren unter den angegebenen Regeln.
- Buswartezeit, Zeitmessung, Uhrwinkel und Tabletten-Zeitabstände: Zeit- und Winkelrechnungen korrekt.
- Logik- und Sprachrätsel: keine Mehrdeutigkeit in den aktiven Aufgaben festgestellt.
- Bei den klassischen Rätseln wurden notwendige Randbedingungen wie „klassische Glühlampe“, „genau eine Kugel ist schwerer“ und die Bootskapazität in der Aufgabenformulierung berücksichtigt.

## 2. Dublettenentscheidung

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:thinking:2effa23a-d2a5-42ca-87f9-39267a0a7961` | `retired` | Die Ein-Zug-Verteilung mit drei Haufen wiederholt die bereits in Aufgabe 9 geprüfte Grundidee. |

## 3. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- Antwortschlüssel und Kurzantworten geprüft.
- `review`-Objekte vollständig für `reviewed` und `retired` gesetzt.
- Keine Aufgabe auf `published` gesetzt.

## 4. Freigabegrenze

Batch 25 ist ein abgeschlossener redaktioneller Prüfblock. Er ersetzt weder die Prüfung der übrigen Denkraum-Bereiche noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
