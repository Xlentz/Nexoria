# V0.5.4 – Lernstand zwischen Start und Profil synchronisieren

## Fehlerursache
Die Lernereignisse speichern `competenceId` als konkrete Kompetenz-ID (z. B. `nature.animals.anatomy-adaptation`) und `topicId` als Themen-ID. Startseite und Profil haben jedoch die Kategorie-ID (`knowledge.nature-environment`) mit `competenceId` verglichen. Dadurch blieben die Kategorien leer, obwohl die globale Statistik Ergebnisse zeigte.

## Änderungen
- Lernereignisse speichern zusätzlich `categoryId`.
- Kategorieabfragen filtern über `categoryId`.
- Legacy-Ereignisse ohne `categoryId` werden für Natur & Umwelt anhand des stabilen `nature.*`-Topic-Präfixes zugeordnet.
- Startseite lädt Kategorieergebnisse und zeigt Bearbeitet/Richtig/Noch offen plus Erfolgsquote.
- Profil aggregiert Kategorieergebnisse nach Kategorie-ID, nicht nach Kompetenz-ID.
- Bestehende Ereignisse werden nicht gelöscht oder verändert.

## Rückwärtskompatibilität
Alte Lernereignisse ohne `categoryId` bleiben erhalten. Die Zuordnung von `nature.*` zu Natur & Umwelt ist eindeutig aus den Content-Topic-IDs ableitbar.

## Prüfgrenzen
Quellcode-Änderung und statische Datenmodellprüfung durchgeführt. Vollständiger Build und Browser-/iPhone-Laufzeittest noch erforderlich.
