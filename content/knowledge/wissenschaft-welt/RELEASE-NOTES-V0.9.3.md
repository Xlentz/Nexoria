# NEXORIA V0.9.3 – Wissenschaft & Weltall integriert

**Datum:** 05.12.2026  
**Freigabe:** Fachredaktionell reviewed für einen begrenzten privaten Testkreis.  
**Nicht freigegeben:** öffentlicher Release / formaler Status `published`.

## Änderungen
- Kategorie `knowledge.science-space` ist aktiv im Kategorienregister und in der Wissensnavigation eingetragen.
- 100 Aufgaben mit Status `reviewed` und dokumentierten Prüfmetadaten.
- 97 zuvor generische Hinweise wurden durch aufgabenspezifische Hinweise ersetzt.
- Redundante SI-Fragen 56–58 wurden durch Meter, Kilogramm und Sekunde ersetzt.
- Matching-Aufgabe 62 prüft nun Pascal, Watt und Tesla statt bereits mehrfach geprüfter Einheiten.
- Aufgabe 69 wurde von einer ungeeigneten Sortieraufgabe in eine klare Verständnisfrage zum Reflexionsgesetz umgewandelt.
- Claim-Mapping und redaktionelle Prüfmatrix aktualisiert.

## Qualitätsstatus
- Content-Schema: PASS 100/100.
- Python-Tests: 16/16 (einschließlich neuer Integrationstests).
- Adaptive-/Auswahltests: 10/10.
- Produktionsbuild: nicht bestätigt; `npm ci` lief in der Arbeitsumgebung in einen Timeout, Offline-Installation scheiterte wegen fehlender Pakete im Cache.

## Einsatzgrenze
Diese Revision ist für einen begrenzten privaten Testkreis vorbereitet. Vor der Weitergabe muss ein erfolgreicher Produktionsbuild und ein kurzer Smoke-Test auf dem Zielgerät erfolgen.
