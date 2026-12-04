# Bugfix V0.6.5 – Lernfortschritt auf der Startseite

## Ursache
Die Startseite hat Ergebnisse ausschließlich mit `categoryId=knowledge.nature-environment` geladen. Dadurch wurden Mathematik-Ergebnisse und Ergebnisse anderer Lernbereiche ausgeblendet. Die Profilseite aggregierte dagegen alle gespeicherten Ergebnisse.

## Änderung
- Startseite lädt jetzt alle gespeicherten Lernergebnisse.
- Für die Kennzahlen wird pro Aufgabe nur das jeweils letzte Ergebnis gezählt (`getLatestResultPerTask`), analog zur Profilseite.
- Bearbeitet, richtig gelöst und noch offen werden über alle Lernbereiche aggregiert.
- Die Wiederholungsanzahl berücksichtigt alle aktuell falschen Aufgaben.
- Beschriftungen der Fortschrittskarte und Lernhistorie sind nicht mehr auf Natur & Umwelt begrenzt.

## Erwartetes Verhalten anhand des gemeldeten Screenshots
- Natur & Umwelt: 31/31
- Zahlen & Mathematik: 10/10
- Gesamt: 41/41
- Startseite sollte daher 41 bearbeitete, 41 richtig gelöste und 0 noch offene Aufgaben anzeigen, sofern keine weiteren Ergebnisse gespeichert sind.

## Datenintegrität
- Keine gespeicherten Ergebnisse werden verändert oder gelöscht.
- Es werden keine Aufgaben oder Fortschrittswerte künstlich hinzugefügt.
- Der Lernfortschritt bleibt lokal gespeichert.
