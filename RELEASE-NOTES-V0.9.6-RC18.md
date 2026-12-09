# Nexoria V0.9.6-RC18 – Quellenlinks geprüft

**Stand:** 09.12.2026  
**Basis:** RC17

## 1. Prüfung der Quellenlinks

Geprüft wurden alle 345 verschiedenen Quellen-URLs der 808 veröffentlichten Aufgaben. Dafür wurden die Quell-Websites in der Cloud-Umgebung freigegeben.

| Ergebnis | URLs |
|---|---:|
| Erreichbar, direkt geprüft (HTTP 200) | 292 |
| Erreichbar, im echten Browser (Chromium) bestätigt: CDC, Cisco, Intel, Telekom | 4 |
| Nicht automatisch prüfbar wegen Bot-Schutz oder Sperre für Rechenzentren (siehe Abschnitt 3) | 49 |
| **Gesamt** | **345** |

Werkzeug: `docs/verification/RC18/werkzeuge/quellenlinks-pruefen.py`. Protokolle: `docs/verification/RC18/quellenlinks.txt` und `quellenlinks.json`, dort mit den betroffenen Aufgaben-IDs.

## 2. Korrigierte Quellen

Sechs Links waren tot oder fehlerhaft. Bei einer Aufgabe kam eine zweite Quelle hinzu. Insgesamt sind 16 Aufgaben betroffen; jede hat eine neue `contentVersion` und `reviewedAt` 09.12.2026. Jede neue Quelle habe ich abgerufen und mit der Aufgabe abgeglichen.

| Problem | Korrektur | Aufgaben |
|---|---|---:|
| Motorik-Modul-PDF: Das Ministerium hat die Domain gewechselt (bmfsfj.de → bmbfsfj.bund.de). | Neue Adresse desselben PDFs, Herausgeber „BMBFSFJ“ | 10 |
| Special Olympics „Unified Sports“: Seite gelöscht (404) | Neue Seite `specialolympics.de/informieren/unified-sports` | 1 |
| Umweltbundesamt-PDF zur Biodiversitätsstrategie: gelöscht (404). Gebraucht wurde es nur für die Definition von „Biotop“. | UBA-Glossar „Biotop“. Die Definition dort deckt die Lösung ab. | 1 |
| FU Berlin „La main à la pâte“ (Pflanzenfresser): Serverzertifikat ungültig, Seite nicht erreichbar | Planet Schule „Energiekreislauf im Wald“ („Erstverbraucher sind immer Pflanzenfresser“) | 1 |
| Planet Schule „Nahrungskette im Teich“: Die URL zeigte auf einen internen Server (`live-origin.`), der den Zugriff verweigert. | Öffentliche Adresse `www.planet-schule.de` | 1 |
| Lübeck „Königin der Hanse“: alte CMS-Adresse nicht erreichbar | Aktuelle Adresse auf `www.luebeck.de`, per Suchindex bestätigt | 1 |
| UBA-Umweltatlas „Stickstoffkreislauf“: Die Seite blockt automatische Abrufe. | Bleibt Quelle. Zusätzlich Planet Wissen „Symbiosen mit Pflanzen“: Pflanzen nehmen Stickstoff nur gebunden auf, Knöllchenbakterien binden Luftstickstoff. | 1 |

In den Herkunftsdateien der Sportwelt (`SOURCE-REGISTER.json`, Batch-Arbeitsordner) habe ich nur die Motorik-Modul-URL ersetzt. Sonst ist dort nichts geändert.

## 3. Nicht automatisch prüfbar (49 URLs)

Diese Websites lehnen automatische Abrufe aus Rechenzentren ab. Sie antworten mit 403/429/401 oder einer Prüfseite wie „Nur einen Moment…“, „Vercel Security Checkpoint“ oder „Access Denied“, oder sie brechen die Verbindung ab. Das sagt nichts darüber, ob die Seite existiert.

- **British Council LearnEnglish / TeachingEnglish:** 12 URLs
- **Olympics.com (IOC):** 7 URLs. Die Integritätsseiten sind laut Suchindex unter diesen Adressen vorhanden.
- **Metropolitan Museum (Heilbrunn Timeline):** 6 URLs
- **Cloudflare Learning Center:** 5 URLs
- **UK Parliament (Living Heritage, Heritage Collections):** 5 URLs
- **ARD alpha:** 3 URLs. Die Website ließ sich weder freigeben noch über die Websuche prüfen.
- **Weitere:** Europarat (2), Open University (2), Smithsonian Maya (2), BMJ, College of Policing, UBA-Umweltatlas, Nationalpark Wattenmeer (laut Suchindex vorhanden) und Lübeck (neue Adresse, laut Suchindex vorhanden)

Diese Links sollten einmal in einem normalen Browser angeklickt werden. Das Skript `quellenlinks-pruefen.py` lässt sich dafür auch lokal starten, ohne Rechenzentrums-IP; dann sinkt die Zahl dieser Fälle deutlich.

## 4. Weitere Korrekturen

- In der README standen in der Prüftabelle noch die Platzhalter `PYCOUNT` und `NODECOUNT`. Sie sind durch die echten Zahlen ersetzt.

## 5. Prüfungen (RC18)

Alle Protokolle liegen in `docs/verification/RC18/`.

- **Content-Schema:** 842 Datensätze; Spiegel `content/` = `public/content/`
- **Tests:** Python 153/153, Node 35/35
- **Produktions-Gate:** PASS (published=808, retired=34)
- **Quality Gates:** alle 7 Wissenswelten `PASS_WITH_EDITORIAL_REVIEW`, 0 Blocker, 0 Hinweise
- **TypeScript-Check und Vite-Build:** bestanden
- **Geräte-Emulation:** iPhone 13, iPhone SE, iPad hoch/quer
- **Offline-Test:** bestanden
- **axe-core, WCAG 2.2 AA:** 0 Verstöße

## 6. Weiterhin offen

- Test auf echten Geräten mit Safari, PWA-Installation, Screenreader
- GitHub-Actions-Lauf nach dem Hochladen
- Die 49 automatisch nicht prüfbaren Links einmal manuell im Browser öffnen
