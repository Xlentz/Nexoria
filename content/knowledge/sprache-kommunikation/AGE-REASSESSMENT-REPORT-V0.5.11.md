# Nexoria – Alters-Reassessment Sprache & Kommunikation V0.5.11

**Prüfgegenstand:** 100 Aufgaben aus V0.5.10  
**Vergleichsbasis:** Einzelreview V0.5.9 und Alters-/Klassenstufenreview V0.5.9  
**Status:** `REASSESSMENT_COMPLETE – PRODUCT_RULE_CHANGE_REQUIRED`  
**Inhaltsstatus:** 100 × `draft`

## 1. Ergebnis

Die 100 Aufgaben wurden erneut anhand ihrer konkreten Aufgabenoperation, sprachlichen Komplexität, Abstraktion, Transferanforderung und vorausgesetzten Lebens-/Medienerfahrung betrachtet. Die bestehende redaktionelle Empfehlung bleibt bestehen:

| Empfohlene Zielgruppe | Aufgaben | Bedeutung |
|---|---:|---|
| Junior (8–10) | 47 | empfohlene Zielgruppe, Mindestalter 8 |
| Senior (11–14) | 53 | empfohlene Zielgruppe, Mindestalter 11 |
| Experte (15+) exklusiv | 0 | keine Aufgabe begründet eine exklusive 15+-Einstufung |

Das Ergebnis bestätigt das Einzelreview V0.5.9: Die vier früheren Experte-Kandidaten (Aufgaben 18, 20, 72 und 95) rechtfertigen keine 15+-Schwelle. Die V0.5.10-Qualitätsprüfung hat keine Änderungen an den Aufgabenformulierungen vorgenommen, die diese Altersentscheidung neu begründen würden.

## 2. Zentrale Korrektur der Produktlogik

Der bisherige Engpass entsteht durch die App-Logik `q.ageRange === stats.age`. Sie behandelt die empfohlene Zielgruppe fälschlich wie eine harte Altersgrenze. Eine Alters-Empfehlung sollte aber nicht automatisch bedeuten, dass ältere Spielende eine Aufgabe nicht mehr erhalten dürfen.

**Empfohlene Trennung:**

- `recommendedAudience`: redaktionelle Hauptzielgruppe (8–10 oder 11–14).
- `recommendedMinAge`: untere Altersorientierung (8 bzw. 11); kein künstliches Höchstalter.
- `difficulty`: Schwierigkeit der konkreten Aufgabe (easy / medium / hard).
- Profil-Eignung: ältere Profile dürfen Aufgaben mit niedrigerem Mindestalter ebenfalls erhalten.

Daraus ergibt sich für die bestehende Auswahl:

| Profil | Verfügbarer Pool | Hinweis |
|---|---:|---|
| Junior 8–10 | 47 | Junior-Aufgaben |
| Senior 11–14 | 100 | Junior + Senior; Schwierigkeitssteuerung bleibt separat |
| Experte 15+ | 100 | Junior + Senior; keine 15+-exklusive Empfehlung |

## 3. Expert-Challenge-Pool

Die 100 Aufgaben verteilen sich laut V0.5.9 auf 59 × `easy`, 40 × `medium` und 1 × `hard`. Für ein anspruchsvolleres Expertenprofil stehen damit **41 Aufgaben mit `medium` oder `hard`** als Challenge-Pool zur Verfügung. Davon ist nur eine Aufgabe als `hard` klassifiziert.

Das ist ein spielbarer Übergangspool, aber noch kein belastbarer Experten-Inhaltspool. Die 40 mittel-schweren Aufgaben dürfen nicht allein durch die Profilwahl zu `hard` umetikettiert werden. Für ein echtes Expertenniveau braucht Nexoria zusätzliche Aufgaben mit höherem Abstraktions-, Transfer- und Analyseanspruch.

## 4. Technische Konsequenz

Die App darf nicht mehr ausschließlich auf exakte Gleichheit `ageRange === stats.age` filtern. Der Adapter bzw. die Laufzeit muss künftig:

1. das empfohlene Mindestalter auswerten;
2. ältere Profile für Aufgaben mit niedrigerem Mindestalter zulassen;
3. Schwierigkeit unabhängig davon steuern;
4. für das Expertenprofil standardmäßig `medium`/`hard` priorisieren und `easy` optional als Warm-up zulassen;
5. Spaced-Repetition-Identitäten stabil halten.

**Nicht zulässig:** Alle 100 Aufgaben pauschal auf `ageRange: "15+"` setzen. Das würde eine nicht belegte Altersfreigabe vortäuschen und die Trennung von Alters-Eignung und Schwierigkeit verletzen.

## 5. Grenzen und Freigabe

- Altersangaben bleiben redaktionelle Empfehlungen; keine empirische Validierung mit Lernenden.
- Keine Klassenstufen- oder Lehrplanzuordnung wird behauptet.
- Keine CEFR-Einstufung wird ergänzt.
- Keine Inhalte, IDs, Antworten, Erklärungen, Quellen, Kompetenz- oder Topic-Referenzen wurden geändert.
- Alle 100 Aufgaben bleiben `draft`.
- Keine App-Datei und kein Produktionsschema wurde verändert.

**Freigabeempfehlung:** Die Alterszuordnung nicht künstlich auf 15+ erweitern. Stattdessen die Produktlogik auf Mindestalter-Eignung umstellen und die Schwierigkeit separat steuern. Für einen echten 15+-Expertenpool anschließend neue, tatsächlich anspruchsvollere Aufgaben produzieren.
