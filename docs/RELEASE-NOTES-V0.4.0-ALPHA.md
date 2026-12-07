# Nexoria V0.4.0 Alpha – Adaptive Engine

## Implementiert
- Versionierte adaptive Entscheidungslogik (Performance-Modell V2).
- Acht-Ereignis-Fenster und 0,6 Gewichtung für unterstützte Antworten.
- Anpassungsanker `lastAdjustmentResultId` gegen Mehrfachanpassung auf identischer Evidenz.
- Gezielte Wiederholungen werden aus der regulären Kalibrierung ausgeschlossen.
- Auswahlprofile für Automatisch, Leicht, Ausgewogen und Anspruchsvoll.
- Nach jeder Antwort wird die verbleibende Aufgabenliste anhand der aktuellen Präferenz und des aktuellen Niveaus neu priorisiert.
- Erweiterter automatisierter Testkatalog.

## Noch offen / nicht als fertig abgenommen
- Profil hat noch kein Alter oder Klassenstufe; individuelle Altersfreigabe kann daher nicht technisch verifiziert werden.
- Pilotaufgabenbestand bleibt begrenzt und ist noch nicht redaktionell als vollständiger Produktionsbestand freigegeben.
- Transparente Anzeige des aktuellen adaptiven Niveaus in der Oberfläche steht noch aus.
- Vollständige Browser-Regression und Produktionsbuild vor Deployment ausführen.
- Schwellenwerte sind Startparameter und nicht empirisch pädagogisch validiert.
