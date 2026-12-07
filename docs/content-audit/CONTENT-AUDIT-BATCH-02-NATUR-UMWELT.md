# Nexoria Content Audit – Batch 02: Natur & Umwelt

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Wissenswelt Natur & Umwelt, Datensätze 26–50 (Index 25–49)  
**Ergebnis:** 20 `reviewed`, 5 `retired`, 0 `draft`, 0 `published`.

## 1. Wesentliche Korrekturen

| Aufgabe | Korrektur | Begründung |
|---|---|---|
| `nexoria:knowledge:74f12888-0fa4-47c2-9a97-fb2bc364cb5c` | Staging-URL durch kanonische Planet-Schule-URL ersetzt | Quellenfundstelle stabilisiert; Aussage zu mehrjährigem Nadelverbleib geprüft. |
| `nexoria:knowledge:2e17f6d2-082b-4d80-97b2-ca4b245348c7` | Nicht passende allgemeine BfN-Seite entfernt | Die Wiesenknopf-Ameisenbläuling-Fundstelle belegt die Auswirkungen des Mahdzeitpunkts direkt. |
| `nexoria:knowledge:6d0b5cff-aeb9-4ff0-8426-e9df207c916d` | Antwortoption präzisiert | Torfbildung setzt dauerhaft wassergesättigte Bedingungen voraus; die frühere Formulierung „dauerhaft oder zeitweise sehr nass“ war zu weit. |
| `nexoria:knowledge:d253bf19-47d1-4f8e-b693-b61899caa15b` | Quelle auf Nationalpark Wattenmeer umgestellt | Die Quelle belegt Salzbelastung und Überflutung als Standortfaktoren für Wattenmeer-Pflanzen direkt. |
| `nexoria:knowledge:5eb53890-1d46-405d-ae10-0c27b0dfc1ef`, `nexoria:knowledge:4ed069a6-ce1b-487c-b155-3fb894ff68e8` | Direkte UBA-Definitionsfundstellen | Allgemeine bzw. nur thematisch nahe Quellen entfernt. |
| `nexoria:knowledge:f8da97d6-13f7-477a-8e4c-669d6b8f7c52`, `nexoria:knowledge:fe6d24d8-79ea-424c-b4e5-acbf26f6d638`, `nexoria:knowledge:b610b765-c9ae-48df-8091-6e4b2c554941` | Biodiversitäts-/Genetikquellen präzisiert | Direkte UBA-Definition bzw. Erläuterung zur Anpassungsfähigkeit verknüpft. |
| `nexoria:knowledge:be8f0890-fbbd-4ea1-96ec-f3251d1f3e46` | „neue Arten“ zu „invasive gebietsfremde Arten“ präzisiert | Die angeführte Quelle beschreibt Konkurrenz und Prädation durch invasive Arten, nicht beliebige neu auftretende Arten. |
| `nexoria:knowledge:de9ab268-2ccf-4a3f-8c36-92c66be81b0d` | DWD-Verweis durch direkt auffindbares UBA-Glossar (Definition nach DWD) ersetzt | Die definitorische Fundstelle ist jetzt unmittelbar verlinkt. |

Bei allen geänderten Inhaltsfeldern wurde `contentVersion` erhöht. IDs blieben unverändert.

## 2. Dublettenentscheidungen

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:knowledge:15d7a43a-1db7-4ef8-8bb1-d8421597252d` | `retired` | Redundanz mit den bereits vorhandenen Aufgaben zur Rolle von Pflanzen als Produzenten/Nahrungsgrundlage (insbesondere Aufgabe 68). |
| `nexoria:knowledge:c87fe609-5f7c-4d5b-9b38-99315789ed1e` | `retired` | Wiederholt die drei Biodiversitätsebenen nahezu wortgleich. |
| `nexoria:knowledge:db7e75e1-3ea9-47f2-877c-7b13fcbd3434` | `retired` | Wiederholt die unmittelbar vorhergehende Frage zu Konkurrenz um Lebensraum und Ressourcen. |
| `nexoria:knowledge:4c1c4195-1d80-403b-8470-3042109e9ebf` | `retired` | Wiederholt die Definition genetischer Vielfalt aus Aufgabe 40 (Index 39). |

Die Aufgaben wurden nicht veröffentlicht. `retired` bedeutet hier: fachlich nicht zwingend falsch, aber als redundanter Datensatz aus dem aktiven Aufgabenpool entfernt.

## 3. Einzelprüfung

Die 21 verbleibenden Aufgaben wurden einzeln auf fachliche Aussage, Quellenpassung, Eindeutigkeit, Lösungsschlüssel, Erklärung, Hinweise, Sprache, Schwierigkeit und technische Struktur geprüft. Die Quellenprüfung umfasste insbesondere BUND Naturschutz, Planet Schule, BfN, Umweltbundesamt, Nationalpark Wattenmeer und Deutscher Wetterdienst.

## 4. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- IDs und Antwortreferenzen geprüft.
- `review`-Objekte vollständig für `reviewed`-Datensätze gesetzt.
- Für `retired`-Datensätze Dublettenprüfung ausdrücklich als nicht bestanden dokumentiert.
- Keine Statusänderung auf `published`.

## 5. Freigabegrenze

Batch 02 ist ein abgeschlossener redaktioneller Bearbeitungsblock. Er ersetzt weder die Prüfung der übrigen Aufgaben noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
