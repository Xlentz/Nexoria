# Nexoria V0.2.2 – Fehlerbehebung Pilotstart

## Beobachtung
Beim Öffnen der Pilotaufgaben auf der veröffentlichten GitHub-Pages-App zeigte die iPhone-Aufnahme nach dem Antippen der Schaltfläche nur noch den blauen Hintergrund. Die Aufnahme zeigt keinen sichtbaren Lade- oder Fehlertext. Eine eindeutige Laufzeitursache lässt sich allein aus dem Video nicht beweisen.

## Änderungen
1. Der Start der Pilotaufgaben erfolgt jetzt ohne vollständige Seiten-Navigation direkt über React-State. Das vermeidet einen unnötigen Reload beim Öffnen.
2. Die JSON-Datei wird anhand der Vite-App-Basis aufgelöst. Damit wird der GitHub-Pages-Unterpfad `/Nexoria/` ausdrücklich berücksichtigt.
3. Der Content-Fetch verwendet `cache: 'no-store'`.
4. Die App-Version wurde auf 0.2.2 erhöht. Der Build generiert dadurch einen neuen Service-Worker-Cache-Namen und kann veraltete App-/Content-Caches ablösen.

## Grenzen der Verifikation
- JSON-Datei und Content-Validator werden separat geprüft.
- Ein vollständiger Vite-Build konnte in der Arbeitsumgebung nicht ausgeführt werden, da `npm ci` in einen Timeout lief.
- Die eigentliche Ursache des vorherigen blauen Bildschirms ist ohne iOS-Safari-Konsole nicht abschließend nachgewiesen.
- Nach Deployment muss der Pilotstart auf dem iPhone erneut getestet werden. Falls der Fehler bleibt, benötigen wir die URL nach dem Antippen sowie idealerweise eine Safari-Webinspektor-Konsolenmeldung.
