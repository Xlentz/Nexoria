# Nexoria V0.6.6 Alpha – Bugfix globale gezielte Wiederholung

## Gemeldetes Verhalten
Ein falsch beantworteter Mathematik-Aufgabeneintrag wurde auf der Startseite korrekt als offen gezählt. Beim Aufruf von „Gezielt wiederholen“ erschien in der Wissensansicht jedoch die Meldung, es gebe keine offenen falsch beantworteten Aufgaben.

## Ursache
Der Wiederholungsmodus lud nur die beim Aufruf voreingestellte Wissenswelt „Natur & Umwelt“. Die Fehlerliste wurde ebenfalls nur für Topics dieser Welt abgefragt. Falsch beantwortete Mathematik-Aufgaben lagen damit außerhalb des geladenen Aufgabenpools.

## Korrektur
- Im Wiederholungsmodus werden die Aufgabenbestände aller integrierten Wissenswelten geladen.
- Die offenen Fehler werden global aus der lokalen Lernhistorie gelesen.
- Pro Aufgabe zählt ausschließlich das letzte gespeicherte Ergebnis.
- Nur Aufgaben, deren `taskId` im geladenen Aufgabenbestand vorkommt, werden in die Wiederholung aufgenommen.
- Bei gemischten Wiederholungen wird die jeweilige Wissenswelt oberhalb der Aufgabe korrekt angezeigt.
- Die normale Aufgabenansicht außerhalb des Wiederholungsmodus bleibt auf die ausgewählte Wissenswelt begrenzt.

## Datensicherheit
- Keine Lernergebnisse werden gelöscht oder verändert.
- Wiederholungen werden weiterhin als separate Ereignisse gespeichert und referenzieren das ursprüngliche Fehlerereignis.
- Die Wiederholung bleibt lokal; keine Synchronisierung oder Veröffentlichung wird aktiviert.

## Prüfungen
- Node-Tests: 27/27 bestanden.
- Python-Tests: 13/13 bestanden.
- Content-Validator: Natur & Umwelt 100/100 und Mathematik 100/100 bestanden.
- TypeScript-/Vite-Produktionsbuild: in dieser Umgebung nicht erneut ausgeführt.
