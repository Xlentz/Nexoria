# Nexoria Content Audit – Batch 14: Technik & Digitales

**Prüfdatum:** 07.12.2026  
**Basis:** RC13, Wissenswelt Technik & Digitales, Datensätze 26–50 (Index 25–49)  
**Ergebnis:** 20 `reviewed`, 5 `retired`, 0 `draft`, 0 `published`.

## 1. Fachliche Ergebnisse

- Netzwerk und LAN: Definitionen und räumliche Abgrenzung korrekt.
- Kabelgebundene Verbindung und WLAN: Unterscheidung korrekt; WLAN ist nicht mit Internetzugang gleichzusetzen.
- Router, Switch und Modem: typische Grundfunktionen korrekt unterschieden; Kombigeräte sind ausdrücklich berücksichtigt.
- Internetstruktur, Paketvermittlung und Netzwerkprotokolle: fachlich korrekt.
- IP-Adresse, Domainname und DNS: Begriffe und Namensauflösung korrekt.
- Client und Server: Anfrage-/Dienstmodell korrekt beschrieben, mit Hinweis auf dessen vereinfachten Charakter.
- Offene Standards: Interoperabilität zwischen Geräten und Diensten verschiedener Anbieter korrekt erklärt.
- E-Mail, Instant Messaging und Videokonferenz: asynchrone/synchrone Nutzung differenziert beschrieben; Instant Messaging wird nicht pauschal als immer synchron dargestellt.
- Dateiübertragung: Definition korrekt.

## 2. Quellenpräzisierungen

- LAN-Definition auf Cisco aktualisiert.
- WLAN/LAN-Unterscheidung auf eine direkte Telekom-Fundstelle umgestellt.
- Router, Switch und Modem auf spezifische Fachseiten bzw. eine Telekom-Erklärung verlinkt.
- IP-Adressdefinition auf eine direkte Cloudflare-Fundstelle umgestellt.
- Kommunikationsformen auf eine aktuelle Bildungsressource von WJEC umgestellt.

## 3. Dublettenentscheidungen

| Aufgabe | Entscheidung | Grund |
|---|---|---|
| `nexoria:knowledge:5bd1b9aa-cdac-574c-9c8c-59ec7b8fa347` | `retired` | Router und Switch werden bereits einzeln in den Aufgaben 30 und 31 geprüft. |
| `nexoria:knowledge:a2222b0f-d0e5-5a67-b2d1-4be360bbcc4b` | `retired` | Kabel und Funk sind bereits in Aufgabe 28 gegenübergestellt. |
| `nexoria:knowledge:f9e987f7-a892-5eff-912b-354e8590e32c` | `retired` | Domainname, DNS und IP-Adresse werden bereits einzeln in den Aufgaben 39–41 geprüft. |
| `nexoria:knowledge:f352f0ac-dd54-53e5-90eb-54c1a32f3154` | `retired` | E-Mail, Chat und Videokonferenz werden bereits einzeln in den Aufgaben 45–47 geprüft. |
| `nexoria:knowledge:1daa796c-3edc-59b3-8b2e-5f8fb016b995` | `retired` | Synchron/asynchron wird durch die Einzelaufgaben und ihre Beispiele bereits abgedeckt. |

Die fünf Aufgaben sind fachlich korrekt, aber gegenüber den jeweils aktiven Einzelaufgaben redundant.

## 4. Technische Prüfung

- JSON-Schema passend zu `schemaVersion` geprüft.
- IDs, Antwortreferenzen und Matching-Paare geprüft.
- `review`-Objekte vollständig für `reviewed` und `retired` gesetzt.
- Keine Aufgabe auf `published` gesetzt.

## 5. Freigabegrenze

Batch 14 ist ein abgeschlossener redaktioneller Prüfblock. Er ersetzt weder die Prüfung der übrigen 50 Aufgaben in Technik & Digitales noch Build-/CI-, Geräte-, Offline- und formale Produktionsfreigaben.
