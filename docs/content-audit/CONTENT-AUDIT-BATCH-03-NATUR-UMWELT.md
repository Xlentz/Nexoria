# Nexoria Content Audit – Batch 03: Natur & Umwelt

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Wissenswelt Natur & Umwelt, Datensätze 51–75 (Index 50–74)  
**Ergebnis:** 24 `reviewed`, 1 `retired`, 0 `draft`, 0 `published`.

## 1. Korrekturen

| Aufgabe | Änderung | Begründung |
|---|---|---|
| `nexoria:knowledge:05e8f8eb-3a13-4c72-a58f-99dc60b2de23` | Kondensationsfrage präzisiert | Kondensation bezeichnet den Übergang von Wasserdampf zu flüssigen Wassertröpfchen. Die frühere Ergänzung „oder Eiskristallen“ vermischte Kondensation mit Gefrieren/Deposition. |
| `nexoria:knowledge:06fad012-2678-4a93-bc63-3c41c2716821` | DWD-Referenzquelle aktualisiert | Die DWD-Erläuterung belegt 30-jährige Klimanormalperioden und die Nutzung unterschiedlicher Referenzzeiträume. |
| `nexoria:knowledge:238aa240-0c9d-47d7-bd15-fef7741f4770` | Quellen-URL auf kanonische Planet-Schule-Seite umgestellt | Die Quelle belegt die Freisetzung von Phosphor und Stickstoff durch Destruenten. |
| `nexoria:knowledge:a2a89f49-4b01-4f99-a0cf-07427dd3ba32` | Quelle auf konkrete Wasserkreislaufbeschreibung umgestellt | Die UBA-Fundstelle beschreibt den kontinuierlichen Austausch zwischen Meeren, Atmosphäre und Kontinenten. |
| `nexoria:knowledge:21e2dd4d-ba5e-40b6-8229-41acca4adc32` | Direkte Humusquelle ergänzt | Die UBA-Seite beschreibt Humus als Speicher- und Puffermedium für Wasser und als Faktor der Bodenstruktur. |
| `nexoria:knowledge:1e44ca4a-c791-4855-b135-848934bd6744` | „tonreich“ zu „schluffreich“ geändert | Die UBA-Quelle vergleicht Sand und Schluff direkt; die Fragestellung wurde an den belegten Vergleich angepasst. |
| `nexoria:knowledge:b7940b61-9958-4cda-8694-7574deafffe0` | Direkte UBA-Fundstelle zum Biotopverbund | Die Quelle belegt Wanderungs- und Ausbreitungsmöglichkeiten sowie genetischen Austausch zwischen Populationen. |

## 2. Dublettenentscheidung innerhalb dieses Batches

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:knowledge:d9ca619d-2820-45fd-877f-b32e31d29f58` | `retired` | Prüft denselben Kondensationsvorgang wie die präzisierte Kurzantwort-Aufgabe 50. |

**Cross-Batch-Entscheidung:** Aufgabe `nexoria:knowledge:de9ab268-2ccf-4a3f-8c36-92c66be81b0d` aus Batch 02 wurde ebenfalls auf `retired` gesetzt, weil sie dieselbe Wetterdefinition wie die freie Kurzantwort in diesem Batch abfragt. Sie wird in den Batch-02-Zahlen geführt, nicht in den Batch-03-Zahlen.

## 3. Einzelprüfung

Die 24 verbleibenden Aufgaben wurden einzeln auf fachliche Aussage, Quellenpassung, Eindeutigkeit, Lösungsschlüssel, Erklärung, Hinweise, Sprache, Schwierigkeit und technische Struktur geprüft. Quellenprüfung unter anderem anhand von Deutschem Wetterdienst, Umweltbundesamt, Planet Schule, Bundesumweltministerium und Bundesministerium der Justiz.

## 4. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- IDs, Antwortreferenzen und erforderliche Quellenfelder geprüft.
- `review`-Objekte vollständig für `reviewed`-Datensätze gesetzt.
- Für `retired`-Datensätze Dublettenprüfung ausdrücklich als nicht bestanden dokumentiert.
- Keine Aufgabe auf `published` gesetzt.

## 5. Freigabegrenze

Batch 03 ist ein abgeschlossener redaktioneller Bearbeitungsblock. Er ersetzt weder die Prüfung der übrigen Aufgaben noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
