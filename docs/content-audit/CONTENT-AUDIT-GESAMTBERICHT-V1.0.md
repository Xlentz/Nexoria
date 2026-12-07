# Nexoria – Gesamtbericht Content-Audit V1.0

**Prüfdatum:** 07.12.2026  
**Geprüfte Basis:** Nexoria V0.9.6-RC13  
**Auditumfang:** alle 742 ursprünglichen Entwürfe; ergänzend 2 zuvor zurückgestellte Datensätze nach Re-Kategorisierung

## 1. Gesamtergebnis

| Status | Anzahl |
|---|---:|
| Bereits vor Audit `reviewed` | 100 |
| Aus den 742 ursprünglichen Entwürfen zusätzlich `reviewed` | 708 |
| `retired` (fachlich korrekt, aber redundant) | 34 |
| Verbleibende `draft` | 0 |
| `published` | 0 |
| **Gesamtbestand** | **842** |

Damit sind alle 742 ursprünglichen Entwürfe entschieden: 708 wurden redaktionell geprüft und freigegeben (`reviewed`), 34 wegen inhaltlicher Redundanz aus dem aktiven Aufgabenpool genommen (`retired`). Zwei Aufgaben wurden zunächst wegen falscher Kategoriezuordnung zurückgestellt und anschließend mit stabilen IDs nach „Wissenschaft & Weltall“ verschoben und dort geprüft. Diese zwei Aufgaben sind Teil der 708 zusätzlich geprüften Datensätze, keine zusätzlichen Datensätze.

## 2. Status nach Wissenswelt und Denkraum

| Bereich | Gesamt | `reviewed` | `retired` |
|---|---:|---:|---:|
| Natur & Umwelt | 98 | 88 | 10 |
| Zahlen & Mathematik | 100 | 100 | 0 |
| Geschichte & Welt | 100 | 99 | 1 |
| Wissenschaft & Weltall | 102 | 102 | 0 |
| Technik & Digitales | 100 | 91 | 9 |
| Sport & Bewegung | 100 | 94 | 6 |
| Sprache & Kommunikation | 100 | 97 | 3 |
| Denkraum – Knobelaufgaben | 28 | 27 | 1 |
| Denkraum – Räumliches Denken | 28 | 27 | 1 |
| Denkraum – Muster & Zahlenfolgen | 28 | 28 | 0 |
| Denkraum – Logisches Denken | 30 | 30 | 0 |
| Denkraum – Strategie & Planung | 28 | 25 | 3 |
| **Gesamt** | **842** | **808** | **34** |

## 3. Wesentliche redaktionelle Eingriffe

- Antwortschlüssel, Aufgabenbedingungen und Erklärungen wurden dort korrigiert, wo sie nicht eindeutig oder unvollständig waren.
- Mehrdeutige Single-Choice-Distraktoren wurden ersetzt, insbesondere bei höflichen englischen Bitten.
- Historische Aussagen wurden qualifiziert, wenn eine Datierung traditionell oder nur näherungsweise gesichert ist.
- Geografische und fachliche Aussagen wurden präzisiert, unter anderem zu Maya-Gebiet, Hanse, Mansa Musas Pilgerreise und Gasaustausch.
- Räumliche Aufgaben erhielten präzisere geometrische Randbedingungen.
- Bei Logikaufgaben wurden mögliche Drittpersonen und weitere zulässige Fälle in den Erklärungen berücksichtigt.
- Wiederholte Aufgaben wurden `retired`, wenn sie gegenüber einer aktiven Aufgabe keinen eigenständigen Lernwert boten.
- Quellen wurden auf direktere oder aktuellere Primär- und Fachfundstellen umgestellt.
- Zwei Aufgaben zu Lungenbläschen und abwechslungsreicher Ernährung wurden aus „Natur & Umwelt“ nach „Wissenschaft & Weltall“ umklassifiziert; stabile IDs blieben erhalten.

Alle Änderungen sind in den 30 Batch-Berichten und den zugehörigen `TASK-QA-BATCH-XX.json`-Dateien dokumentiert.

## 4. Technische Abschlussprüfung

| Prüfung | Ergebnis |
|---|---|
| Datensätze im aktiven Inhaltsbestand | 842 |
| Eindeutige IDs | 842 |
| Doppelte IDs | 0 |
| Schemafehler | 0 |
| SHA-256-Manifest: gehashte Dateien | 457 |
| Manifest-Einträge inkl. Verzeichnisse | 530 (457 Dateien + 72 Verzeichnisse + Root-Eintrag) |
| SHA-256-Abweichungen nach technischer Nachprüfung | 0 |
| Verbleibende Drafts | 0 |

Die Validierung bezieht sich auf den Inhaltsbestand und das Manifest des gelieferten ZIP-Pakets.

## 5. Was dieses Audit nicht bestätigt

Dieses Audit ist keine vollständige Geräte- oder Produktionsabnahme. Folgende Punkte sind weiterhin offen bzw. separat nachzuweisen:

1. TypeScript- und Vite-Produktionsbuild mit installierten Abhängigkeiten (npm-Registry-/Cache-Zugriff fehlte in der lokalen Nachprüfung).
2. GitHub-CI-Lauf für den konkreten Commit; lokale Regressionen sind inzwischen 119/119 Python und 24/24 Node bestanden.
3. Funktionsprüfung auf iPhone/Safari und als PWA.
4. Prüfung auf Tablet und Desktop.
5. Offline- und Cache-Verhalten.
6. Formale menschliche redaktionelle und technische Release-Freigabe.

Der aktuelle Status bleibt deshalb **`releaseStatus: BLOCKED`**. Es wurde kein Inhalt auf `published` gesetzt; `published = 0`.

## 6. Empfehlung für den nächsten Schritt

Die lokale technische Nachprüfung ist in `docs/TECHNICAL-RELEASE-CHECK-2026-12-07.md` dokumentiert. Als nächstes müssen Abhängigkeiten in einer Umgebung mit Registry-Zugriff installiert, TypeScript-Check und Vite-Build bestanden und die Geräte-/Offlineabnahme dokumentiert werden. Erst danach ist eine separate menschliche Freigabe und Veröffentlichung sachgerecht.
