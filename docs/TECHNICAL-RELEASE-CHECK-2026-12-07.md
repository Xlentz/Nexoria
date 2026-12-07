# Nexoria RC13 – Technische Release-Nachprüfung

**Prüfdatum:** 07.12.2026  
**Prüfbasis:** `NEXORIA-V0.9.6-RC13-CONTENT-AUDIT-COMPLETE.zip`  
**Ergebnis:** technischer Prüfstand verbessert; Produktionsfreigabe weiterhin `BLOCKED`.

## 1. Erfolgreich ausgeführte Prüfungen

| Prüfung | Ergebnis | Befund |
|---|---|---|
| Kanonische Content-Schema-Validierung | PASS | 842/842 Datensätze, 12 Inhaltsdateien, keine Schema-/ID-Fehler |
| Python-Regression | PASS | 119/119 Tests |
| Node-Regression | PASS | 24/24 Tests |
| `npm test` | PASS | kombinierter Testlauf erfolgreich |
| Mathematik-Quality-Gate | PASS_WITH_EDITORIAL_REVIEW | 100 Aufgaben, 0 Blocker, 1 Hinweis |
| Sport-Quality-Gate | PASS_WITH_EDITORIAL_REVIEW | 100 Aufgaben, 0 Blocker, 0 Hinweise |
| Service-Worker-Syntax | PASS | `public/sw.js` und `scripts/generate-sw.mjs` mit `node --check` geprüft |
| SHA-256-Manifest | PASS | 457 Dateien gehasht; 72 Verzeichniseinträge plus Root-Eintrag; 530 Manifest-Einträge; 0 Abweichungen und 0 fehlende Einträge |

Die sieben Wissenswelt-Quality-Gates wurden vollständig erneut ausgeführt: 7/7 `PASS_WITH_EDITORIAL_REVIEW`, 0 Blocker und 2 Hinweise (Sprache & Kommunikation sowie Zahlen & Mathematik).

Die Regressionstests enthielten vor der Nachprüfung überholte Annahmen aus früheren Datenständen (z. B. Draft-Status aller Aufgaben und frühere Kategoriegrößen). Diese Tests wurden so aktualisiert, dass sie die tatsächlichen RC13-Auditstatus und Kategorieumfänge prüfen. Inhalts- und Lösungsprüfungen wurden dabei nicht entfernt.

## 2. Korrigierter Release-Gate-Fehler

Das bisherige `scripts/release_gate.py` zählte auch `retired`-Datensätze als noch zu veröffentlichende Inhalte. Das war fachlich falsch: `retired` kennzeichnet bewusst aus dem aktiven Aufgabenpool entfernte Dubletten und darf nicht auf `published` gesetzt werden.

Die Berechnung wurde korrigiert:

- `published`: freigegebene aktive Inhalte
- `retired`: bewusst ausgeschlossene Inhalte; blockieren das Gate nicht
- `draft` und `reviewed`: aktive, aber noch nicht veröffentlichte Inhalte; blockieren das Gate
- unbekannte Statuswerte: verbleiben ebenfalls im nicht freigegebenen Bestand und blockieren

Ein Regressionstest sichert dieses Verhalten ab. Das aktuelle Gate-Ergebnis lautet daher sachgerecht: **808 aktive Aufgaben warten auf `published`; 34 `retired` sind ausgenommen; 0 veröffentlicht.**

## 3. Nicht nachgewiesene Prüfungen

| Prüfung | Status | Grund |
|---|---|---|
| `npm ci` | BLOCKED | Online-Installation lief in Timeout; Offline-Installation scheitert mit `ENOTCACHED`, erforderliche Pakete fehlen im Cache |
| TypeScript-Check | NOT VERIFIED | React-/React-DOM-Typdeklarationen fehlen; der Aufruf kann nicht als bestandener Quellcodecheck gewertet werden |
| Vite-Produktionsbuild | NOT RUN | Vite und vollständige Projektabhängigkeiten konnten nicht installiert werden |
| GitHub Actions | NOT VERIFIED | Kein GitHub-Repository-/Actions-Zugriff in dieser Sitzung |
| Browser-Smoke-Test | OPEN | Keine vollständige Browserausführung dokumentiert |
| iPhone/Safari, Tablet, Desktop | OPEN | Keine reale Geräteabnahme durchgeführt |
| PWA-Installation und Offline-/Update-Verhalten | OPEN | Keine reale Geräte-/Offlineabnahme durchgeführt |
| WCAG 2.2 AA | OPEN | Vollständige Accessibility-Prüfung nicht durchgeführt |
| Menschliche redaktionelle Freigabe | OPEN | `reviewed` ist keine formale menschliche `published`-Freigabe |

## 4. Inhaltsstatus und Veröffentlichungssicherheit

| Status | Anzahl |
|---|---:|
| `reviewed` | 808 |
| `retired` | 34 |
| `draft` | 0 |
| `published` | 0 |
| **Gesamt** | **842** |

Die App filtert die Aufgaben-Runtime auf `published`. Die JSON-Dateien liegen jedoch im statischen `public/content`-Verzeichnis. Bei einer öffentlichen statischen Hosting-Konfiguration sind die Dateien direkt über ihre URLs abrufbar; Statusfelder stellen keinen Zugriffsschutz dar. Vor einer öffentlichen Bereitstellung muss daher auch die Hosting-/Repository-Sichtbarkeit geklärt sein.

## 5. Release-Entscheidung

**Kein Produktionsrelease.** Die lokal ausführbaren Inhalts-, Python-, Node-, Quality-Gate- und Syntaxprüfungen sind bestanden. Abhängigkeiten, TypeScript, Vite-Build, CI, Geräte-/PWA-/Offlineabnahme, Accessibility und menschliche redaktionelle Freigabe bleiben offen.

Der nächste technische Schritt ist ein vollständiger Lauf in einer Umgebung mit Registry-Zugriff und Repository-CI. Erst nach erfolgreichem Build und dokumentierter Geräteabnahme kann die formale redaktionelle Freigabe und ein kontrollierter Statuswechsel auf `published` erfolgen.
