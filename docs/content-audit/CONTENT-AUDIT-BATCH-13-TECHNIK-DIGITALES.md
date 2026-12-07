# Nexoria Content Audit – Batch 13: Technik & Digitales

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Wissenswelt Technik & Digitales, Datensätze 1–25 (Index 0–24)  
**Ergebnis:** 22 `reviewed`, 3 `retired`, 0 `draft`, 0 `published`.

## 1. Fachliche Ergebnisse

- Hardware/Software-Abgrenzung: korrekt.
- Eingabe, Verarbeitung, Speicherung und Ausgabe: korrekt beschrieben.
- Tastatur, Mikrofon, Monitor und Touchscreen: typische Funktionen korrekt zugeordnet.
- CPU, RAM, SSD, HDD, Mainboard, GPU, Netzteil und Kühlsysteme: Grundfunktionen fachlich korrekt.
- USB und HDMI: typische Einsatzbereiche korrekt; die Aufgaben weisen darauf hin, dass konkrete Fähigkeiten vom Standard und Gerät abhängen.
- Drucker, Scanner, Lautsprecher und Webcam: Funktionen korrekt zugeordnet.
- Der vereinfachte Ablauf aus Audioeingabe, Verarbeitung und Audioausgabe ist korrekt und als Vereinfachung gekennzeichnet.
- Die Mehrkern-Aufgabe vermeidet die falsche Annahme einer stets proportionalen Leistungssteigerung.

## 2. Dublettenentscheidungen

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:knowledge:2f851413-513d-5742-bb27-51d0cd302b24` | `retired` | CPU und RAM werden bereits einzeln in den Aufgaben 7 und 10 geprüft. |
| `nexoria:knowledge:5aa2783d-0d4d-5472-812f-533e1acddd31` | `retired` | HDD und SSD werden bereits einzeln in den Aufgaben 14 und 15 geprüft. |
| `nexoria:knowledge:3b7ad9ca-fbec-553b-b20b-90f181808914` | `retired` | CPU und GPU werden bereits einzeln in den Aufgaben 7 und 18 geprüft. |

Die drei Matching-Aufgaben sind fachlich korrekt, aber inhaltlich redundant zu den jeweiligen Einzelaufgaben. Die Einzelaufgaben bleiben aktiv.

## 3. Quellenprüfung

Harvard CS50, Stanford CS101, Intel Education und IBM wurden als fachliche Quellen für Computerhardware und grundlegende Rechnerfunktionen geprüft. Die Quellen stützen die Funktionsbeschreibungen; technische Details werden bewusst auf typische Grundfunktionen begrenzt.

## 4. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- IDs, Antwortreferenzen und Matching-Paare geprüft.
- `review`-Objekte vollständig für `reviewed` und `retired` gesetzt.
- Keine Aufgabe auf `published` gesetzt.

## 5. Freigabegrenze

Batch 13 ist ein abgeschlossener redaktioneller Prüfblock. Er ersetzt weder die Prüfung der übrigen 75 Aufgaben in Technik & Digitales noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
