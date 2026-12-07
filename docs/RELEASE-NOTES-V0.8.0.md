# NEXORIA V0.8.0 – Simplified Difficulty System

## Änderungen
- Alterseingabe und altersbasierte Aufgabenfilterung vollständig aus der App entfernt.
- Content-Schema 1.3: `ageRange` ist kein Pflichtfeld mehr; bestehende Altersmetadaten wurden aus den aktiven Aufgabenpaketen entfernt.
- Zentrale Schwierigkeitspräferenz mit genau drei Stufen: Leicht, Mittel, Schwer.
- Die Präferenz priorisiert Aufgaben, schließt andere Schwierigkeitsstufen aber niemals aus.
- Automatische Schwierigkeitsanpassung und automatische Leistungsentscheidungen werden nicht mehr ausgeführt.
- Neue und bestehende Lernhistorie bleibt erhalten; alte adaptive Leistungsdatensätze bleiben ungenutzt und werden nicht gelöscht.
- Legacy-Profile werden migriert: `easy` bleibt Leicht, `challenging` wird Schwer, `balanced` und `adaptive` werden Mittel.

## Geltungsbereich
Die Einstellung liegt zentral im Profil und wird bei der Aufgabenreihenfolge in den aktuell implementierten Wissenswelten verwendet. Der Denkbereich enthält derzeit noch keine Aufgaben-Engine; sobald Aufgaben dort integriert werden, ist dieselbe zentrale Präferenz anzuwenden.

## Regression
Prüfen: alle Alterswerte erhalten denselben Aufgabenpool; jede der drei Schwierigkeitspräferenzen lässt alle vorhandenen Aufgabenstufen verfügbar; alte Profilwerte migrieren ohne Lernstandverlust.
