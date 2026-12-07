# Nexoria Content Audit – Batch 04: Natur & Umwelt

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Wissenswelt Natur & Umwelt, Datensätze 76–100 (Index 75–99)  
**Ergebnis:** 21 `reviewed`, 2 `retired`, 2 `draft`, 0 `published`.

## 1. Korrekturen und Quellenpräzisierungen

| Aufgabe | Änderung | Begründung |
|---|---|---|
| `nexoria:knowledge:f8fd23f6-fe31-48c7-9a7f-425258466924` | Quelle auf UBA-Kreislaufwirtschafts-FAQ umgestellt | Die Quelle beschreibt Ressourcenschonung, langlebige Produkte, Abfallvermeidung und Recycling als Ziele der Kreislaufwirtschaft. |
| `nexoria:knowledge:7cd52fba-03ee-44e2-b07d-ff5f1a1fb5be` | Quelle auf UBA-Bioabfallseite umgestellt | Die UBA-Seite benennt Kunststofftüten und Blumentöpfe ausdrücklich als Fremdstoffe, die die Kompostqualität beeinträchtigen. |
| `nexoria:knowledge:bc2c3c78-81a8-4cb5-b105-a0d0f4cbefbf` | Direkte UBA-Energiesparquelle | Belegt den Zusammenhang zwischen geringerem Energieverbrauch und geringerem CO₂-Ausstoß. |
| `nexoria:knowledge:8db2607a-8495-4399-835b-809f0ab89cbb` | NABU-Quelle präzisiert | Belegt Blütenangebot und Nistmöglichkeiten für Wildbienen. |
| `nexoria:knowledge:1f7946f3-125a-4fdd-95fc-5af50571292e` | Quelle auf NABU-Naturknigge umgestellt | Belegt Abstandhalten und das Vermeiden von Störungen bei Wildtieren. |
| `nexoria:knowledge:09491b92-1c26-4a0f-8cfc-c7d9ebbb28bd` | Quelle auf UBA-Landwirtschaftsseite umgestellt | Belegt die prägende Rolle der Landwirtschaft für Kulturlandschaften in Deutschland. |
| `nexoria:knowledge:11ec9383-0477-41fd-81ec-934b25fc13d4`, `nexoria:knowledge:e04ad5fb-f933-44d8-a4f8-f72ecf01a83a` | UBA-Quellen zu Agrarlandschaft und Artenvielfalt präzisiert | Die Quellen belegen Auswirkungen von Landnutzung und Intensivierung auf Lebensräume und Artenvielfalt. |
| `nexoria:knowledge:0d90317a-918b-4344-86cb-0925f3606953` | Quelle auf NABU-Amphibienübersicht umgestellt | Frösche und Kröten werden dort ausdrücklich den Amphibien zugeordnet. |
| `nexoria:knowledge:9b0b3ed3-900e-427e-9858-ec99abf6a237` | Sortierschritt zur Kondensation präzisiert | Wasserdampf kondensiert zu Wassertröpfchen; Eiskristalle entstehen nicht durch denselben Phasenübergang. |
| `nexoria:knowledge:da056fa0-0a18-4865-a3b7-a5e2ae2c5167` | Direkte UBA-Quelle zu Bodenfunktionen | Belegt die vier Zuordnungsbereiche des Items. |

## 2. Dublettenentscheidungen

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:knowledge:fb4ab292-c76c-47eb-906d-1a792659bc1a` | `retired` | Wiederholt die Wasseraufnahme über Wurzeln aus Aufgabe 3; die allgemeinere Kurzantwort bleibt aktiv. |
| `nexoria:knowledge:c1ff96aa-2356-45ef-a2e0-ef6403116a6a` | `retired` | Konkurrenz und Verdrängung invasiver Arten werden bereits in Aufgabe 45 geprüft. |

**Cross-Batch-Entscheidungen:** Aufgabe 3 aus Batch 01 wurde nach Vergleich mit Aufgabe 93 auf `reviewed` gesetzt. Aufgabe 12 aus Batch 01 wurde zugunsten der Sortieraufgabe 92 auf `retired` gesetzt.

## 3. Zurückgestellte Aufgaben

| Aufgabe | Status | Grund |
|---|---|---|
| `nexoria:knowledge:c4c9f7b3-4914-4d10-bcbf-15cddd062a5d` | `draft` | Lungenbläschen/Gasaustausch ist Humanphysiologie und passt fachsystematisch eher in „Wissenschaft & Weltall“ als in „Natur & Umwelt“. |
| `nexoria:knowledge:6d1a8fdc-7aa7-417d-97df-528d624c71a0` | `draft` | Allgemeine Ernährungslehre ist nicht eindeutig der Wissenswelt „Natur & Umwelt“ zugeordnet; Kategorieentscheidung erforderlich. |

Diese beiden Aufgaben wurden fachlich geprüft, aber nicht auf `reviewed` gesetzt, solange die Kategoriezuordnung ungeklärt ist.

## 4. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- IDs, Antwortreferenzen und Quellenfelder geprüft.
- `review`-Objekte für `reviewed`- und `retired`-Datensätze gesetzt.
- Die zwei Kategorie-Fälle bleiben bewusst `draft`.
- Keine Aufgabe auf `published` gesetzt.

## 5. Freigabegrenze

Batch 04 ist ein redaktioneller Bearbeitungsblock. Er ersetzt weder die Prüfung der übrigen Aufgaben noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
