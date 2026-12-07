# Integrationsstatus – Nexoria V0.9.6-rc.2

**Basis:** V0.9.5 – Sport & Bewegung integriert  
**Kandidat:** V0.9.6-rc.2  
**Kategorie:** `knowledge.language-communication`  
**Aufgabenbasis:** Sprache & Kommunikation V0.5.10 / Schema 1.4

## Integrationsumfang

1. Die bestehende Kategorie-ID war bereits im aktiven Kategorienregister und in der Profil-Lernstandsauswertung enthalten.
2. Die KnowledgePage registriert die Wissenswelt genau einmal und zeigt sie als siebte Wissenswelt an.
3. Die 100 Aufgaben werden im kanonischen Schema 1.4 aus `public/content/knowledge/sprache-kommunikation/tasks.json` geladen.
4. Die Aufgaben durchlaufen dieselbe Aufgabenanzeige, Antwortprüfung, Schwierigkeitspriorisierung und Lernhistorie wie die anderen Wissenswelten.
5. Die globale Wiederholung falsch beantworteter Aufgaben berücksichtigt die neue Wissenswelt.
6. Die Lernhistorie speichert `taskId`, `categoryId`, `competenceId`, `topicId`, Schwierigkeit und Ergebnis.
7. Die Content-Datei wird im generierten Service Worker für den Offline-Start vorgemerkt.
8. `npm run validate:content` und CI berücksichtigen alle sieben Wissenswelten.

## Fehlerkorrektur gegenüber V0.9.6-rc.1

Die vorherige Integration enthielt fünf identische Einträge in `KNOWLEDGE_WORLDS` und fünf identische Precache-Zeilen. Das führte zu fünf identischen Wissenswelt-Karten und unnötigen mehrfachen Content-Fetches. In V0.9.6-rc.2 wurde dies auf genau einen Eintrag je Stelle reduziert. Regressionstests prüfen diese Eindeutigkeit.

## Content-Integrität

Die Datei `tasks.json` ist byte-identisch mit der Quelldatei aus `NEXORIA-SPRACHE-KOMMUNIKATION-V0.5.10-QUALITAETSSICHERUNG.zip`. SHA-256 ist im `CONTENT-PACKAGE-MANIFEST-V0.5.10.json` dokumentiert und wird durch einen Test geprüft.

- Aufgaben: 100
- Status: 100 `draft`
- Inhaltstyp: 100 `single-choice`
- Schwierigkeit: 59 easy / 40 medium / 1 hard
- Themen: 16
- Kompetenzen: 66
- Quellenregister: 82 Einträge
- Claim-Mapping: 104 Einträge

## Altersmodell

V0.9.5 besitzt kein Altersprofil. Die Alters-Reassessment-Unterlagen V0.5.11 sind deshalb nur redaktionelle Metadaten und werden nicht als Runtime-Filter angewendet. Keine Aufgabe erhält ein künstliches `ageRange`-Feld. Die globale Schwierigkeitspräferenz sortiert Aufgaben, sie filtert keine Stufe aus.

## Testergebnisse dieses Pakets

Die finalen Zahlen stehen in `VERIFICATION-REPORT-V0.9.6-RC2.md`. Der TypeScript-/Vite-Build und der iPhone-/Safari-/Offline-Praxistest bleiben getrennte Release-Gates, sofern sie in dieser Umgebung nicht tatsächlich erfolgreich ausgeführt werden konnten.

## Nicht erfolgt

- Keine Änderung am externen GitHub-Repository
- Kein Push oder Pull Request
- Kein Deployment
- Keine Änderung an den sechs bestehenden Wissenswelten
- Keine redaktionelle Statusänderung der 100 Aufgaben
