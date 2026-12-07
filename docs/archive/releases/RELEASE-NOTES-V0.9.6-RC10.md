# Nexoria V0.9.6-RC10 – Abschlussaudit und gezielte Korrekturen

**Status:** Release Candidate / Testversion, keine Produktionsfreigabe  
**Basis:** RC9  
**Stand:** 06.12.2026

## Korrekturen

- Startseite nennt vorhandene Wissens- und Denkbereiche nicht mehr irrtümlich „noch nicht bereit“.
- Die Wiederholungsanzeige zählt nur offene Fehler aus Wissenswelten, da der bestehende Wiederholungsbildschirm ausschließlich die sieben Wissenswelten lädt. Fehler aus Denkaufgaben werden weiterhin im Lernstand erfasst, aber nicht fälschlich als im Wissens-Wiederholungsmodus verfügbar gezählt.
- `getCurrentTaskResults(competenceId)` filtert nun tatsächlich nach `competenceId`, bevor je Aufgabe der letzte Lernversuch bestimmt wird.
- Eine veraltete IndexedDB-Verbindung wird bei `versionchange` geschlossen und der lokale Verbindungs-Cache zurückgesetzt.
- Die Profilbeschreibung der Schwierigkeitspräferenz entspricht jetzt dem tatsächlichen Verhalten: bevorzugte Reihenfolge in den Wissenswelten; Denkaufgaben behalten die feste RC9-Progression Leicht → Mittel → Schwer.
- Neue Regressionstests sichern beide Filterkorrekturen und die Kompatibilität mit älteren Natur-&-Umwelt-Lernverläufen ab.
- Der GitHub-Validierungsworkflow führt das redaktionell-strukturelle Quality Gate für alle sieben Wissenswelten aus.
- Ein separates `npm run release:gate` verhindert eine Produktionsfreigabe, solange statische Inhaltsdateien Draft- oder Review-Aufgaben enthalten.
- Offline-Integritätstests prüfen die zwölf Aufgabenpakete und PWA-Manifest-Icons gegen den tatsächlichen Dateibestand.

## Aktueller Auditbefund

- 842 Aufgaben in 12 Paketen; 842 eindeutige IDs.
- Content-Schema: 842/842 bestanden.
- Python-Tests nach RC10-Änderungen: 101/101 bestanden.
- Node-Tests nach RC10-Änderungen: 24/24 bestanden.
- Alle sieben Wissenswelten: automatisches Quality Gate ohne Blocker; Warnhinweise bleiben redaktionell zu prüfen.
- Es liegen weiterhin keine exakten Prompt-Duplikate in der Denkwerkstatt vor; 33 ähnliche Aufgabenpaare erfordern redaktionelle Priorisierung, nicht automatische Löschung.

## Nicht freigegeben / offen

- 842/842 Aufgaben sind derzeit nicht `published` (742 `draft`, 100 `reviewed`). Das Produktions-Gate bleibt deshalb erwartungsgemäß blockiert.
- npm-Registry-Zugriff war in der Erstellungsumgebung wegen DNS-Fehlern (`EAI_AGAIN`) nicht verfügbar; vollständige TypeScript-/Vite-Build-Prüfung konnte hier nicht erneut durchgeführt werden.
- iPhone/Safari, Screenreader, echte Offline-Abnahme und WCAG-2.2-AA-Test bleiben manuelle Abnahmen.
- Eine zusätzliche TypeScript-Syntax-/Transpile-Prüfung der 13 ausführbaren TS-/TSX-Dateien sowie ein Parse-Check aller 17 TS-/TSX-Dateien einschließlich Deklarationen ergaben keine Syntaxdiagnosen; dies ersetzt nicht den vollständigen Typcheck.
- Lernakademie ist weiterhin ein Platzhalterbereich. Export/Import des lokalen Lernstands und ein vollwertiges adaptives Wiederholungssystem sind noch nicht integriert.

**Freigabeentscheidung:** RC10 ist eine auditierte und punktuell optimierte Testversion. Keine öffentliche Produktionsfreigabe.
