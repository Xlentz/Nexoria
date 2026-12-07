# Nexoria – Sprache & Kommunikation V0.5.10
## Abschließende redaktionelle und Quellen-Nachprüfung

**Prüfdatum:** 05.12.2026  
**Basis:** V0.5.9, Kompetenzregister V1.0, Schema 1.4, bestehender Nexoria-Spielbestand (English Explorer, 129 Aufgaben)  
**Status:** `QUALITY_REVIEW_PASS_WITH_RELEASE_GATES`  
**Inhaltsstatus:** alle 100 Aufgaben bleiben `draft`

## 1. Ergebnis

Die redaktionelle Nachprüfung bestätigt die in früheren Korrekturrunden behobenen Aufgabenfehler. Es wurden keine neuen inhaltlichen Blocker in Aufgabenstamm, Antwortoptionen oder Lösungsschlüsseln festgestellt. Sechs Aufgaben erhielten präzisere bzw. ergänzende Quellenreferenzen. Es wurden keine Aufgabenformulierungen, Antwortoptionen, Lösungsschlüssel oder Erklärungen geändert.

| Prüfbereich | Ergebnis |
|---|---|
| Aufgabenanzahl / IDs | 100 / 100 eindeutig |
| Status | 100 × `draft` |
| Antwortoptionen | 4 je Aufgabe |
| Lösungsschlüssel | genau 1 gültige Options-ID je Aufgabe |
| Antwortpositionen | A/B/C/D jeweils 25 |
| Kompetenzreferenzen | 66 freigegebene IDs, gemäß V0.5.9 validiert |
| Topic-/Kompetenzzuordnung | 100/100 gegen Kompetenzregister V1.0 geprüft |
| Lernziele | 100 eindeutig |
| Exakte Prompt-Dubletten | keine |
| Quellen | alle 100 Aufgaben mit mindestens einer Quelle |

## 2. Frühere redaktionelle Blocker

Die fünf konkreten Befunde aus V0.5.6 sind in V0.5.7 behoben: Aufgabe 11 (Lückensatz), 22 (mehrdeutige höfliche Bitte), 27 (zweite plausible Antwort), 30 (exklusive Varietätenzuordnung) und 43 (mehrdeutige Ich-Botschaft). Die 25 beschädigten Kompetenz-IDs aus Aufgaben 51–75 wurden mit dem Kompetenzregister V1.0 in V0.5.8 migriert. Die Antwortpositionen sind nach gespeicherter Optionsreihenfolge 25/25/25/25; die frühere gegenteilige Auswertung in V0.5.6 war ein Auditfehler durch Verwechslung von Options-ID und Position.

## 3. Historische 21 Warnungen

Die 21 Warnungen aus V0.1 bezogen sich auf eine automatisierte Heuristik „sehr kurze Antwortoption“. Die Einzelprüfung der betroffenen Aufgaben ergibt keinen eigenständigen Qualitätsmangel: kurze Einheiten sind dort der Lerngegenstand (z. B. Präpositionen, Affixe, Wortarten, Grußformeln oder Konnektoren). Sie sind deshalb als `NO_DEFECT` klassifiziert. Die alte Warnzahl ist kein aktueller Release-Blocker. Details stehen in `LEGACY-WARNING-REVIEW-V0.5.10.csv`.

## 4. Überschneidungen mit English Explorer

Die 129 bestehenden English-Explorer-Aufgaben wurden gegen die neue Kategorie abgeglichen. Fünf thematische Überschneidungen bleiben, sind jedoch nach Aufgabenoperation und Lernziel unterscheidbar: indirekte Rede, Dialekt/Akzent, rhetorische Wiederholung und Ironie. Keine wurde als exakte Dublette bewertet. Aufgabe 38 ist ein veralteter Kandidat aus einem früheren Audit: Sie behandelt in V0.5.9 Minimalpaare („ship/sheep“) und nicht Akzent/Dialekt. Der aktuelle Akzent-Bezug liegt bei Aufgabe 87.

Entscheidung: die Aufgaben bleiben bestehen. Aufgabe 65 und English-Explorer-Aufgabe 105 sollten nicht unmittelbar nacheinander ausgespielt werden, da beide Anapher/Wiederholung behandeln, aber unterschiedliche kognitive Operationen verlangen.

## 5. Überschneidungen innerhalb der Kategorie

Fünf frühere Kandidatenpaare wurden erneut bewertet. Alle fünf bleiben bestehen: Wiederholung vs. langsameres Sprechen (22/26), empathisches Zuhören vs. Paraphrasieren (41/46), Aufgabenklärung vs. Deeskalation (50/59), zwei unterschiedliche höfliche Bitten (21/25) und Zusammenfassungen unterschiedlicher Informationstypen (57/68). Es handelt sich um sinnvolle Übung derselben übergeordneten Kompetenz, nicht um identische Aufgaben.

## 6. Quellen-Nachprüfung

Die früheren Quellenberichte waren in der Zählung nicht vollständig konsistent: V0.5.6 nannte sieben Teilstützungen; die Mapping-Datei V0.5.5 enthielt fünf `partial`-Einträge, während Aufgabe 64 als `direct` markiert war, obwohl die Review-Notiz die fehlende Passung zur mündlichen Situation benannte. Diese Unstimmigkeit wurde im aktuellen Lauf nicht übernommen.

Die folgenden sechs Aufgaben erhielten neue oder ergänzende Quellenreferenzen:

- **18:** IDS grammis erläutert ausdrücklich mehrdeutige Pronomenbezüge bei mehreren möglichen Bezugswörtern.
- **35:** British Council TeachingEnglish empfiehlt verbale Klärungsfragen und zeigt ein Missverständnis zwischen „sixty“ und „seventy“.
- **58 und 64:** Cambridge University Press behandelt gesprochene verbale Ironie sowie Kontext und vokale/prosodische Hinweise.
- **85:** Cambridge University Press stellt dar, dass Sprachen unterschiedliche Wortformen nutzen und keine Sprache/Varietät grundsätzlich besser oder schlechter ist.
- **87:** Europarat und Cambridge unterscheiden Akzent-/Aussprachemerkmale von Verständlichkeit und weiteren Dimensionen der Sprachkompetenz.

Die neuen Referenzen sind in `tasks.json`, `SOURCE-REGISTER-V0.5.10.json`, `SOURCE-CLAIM-MAPPING-V0.5.10.json` und `SUPPLEMENTAL-SOURCE-REVALIDATION-V0.5.10.csv` dokumentiert.

**Prüfgrenze:** Dieser Lauf hat die zuvor als teilweise/qualifiziert dokumentierten Fälle gezielt nachgeprüft und ergänzt. Er ist keine vollständige erneute Live-Öffnung sämtlicher 102 Claim-Mappings und 82 Quellenregister-Einträge. Die früheren V0.5.4/V0.5.5-Quellenprüfungen bleiben Teil der Belegkette; eine komplette Neuprüfung aller Quellen wäre ein separater Audit.

## 7. Verbleibende Release-Gates

Die Aufgaben sind redaktionell und technisch weitgehend vorbereitet, aber noch nicht für die produktive Integration freigegeben. Es bleiben drei klare Gates:

1. **Alters-/Zielgruppenmodell:** `ageRange` fehlt weiterhin in allen 100 Aufgaben. Eine ältere Alterskalibrierung V0.5.3 enthält zwar 100 redaktionelle Schätzungen (Junior 47, Senior 49, Experte 4), aber alle sind `EDITORIAL_ESTIMATE_NOT_EMPIRICALLY_VALIDATED` und `appliedToTask=False`. Sie stammt zudem aus der Zeit vor der V0.5.9-Schwierigkeitskorrektur. Das Schema-1.5-Zielgruppenmodell V0.2.1 ist ein Entwurf und hat im unabhängigen Audit noch offene HIGH- und MEDIUM-Findings. Keine Alterszuordnung aus Schwierigkeit ableiten oder automatisch ergänzen.
2. **Integrationsadapter:** Das aktuelle Spiel filtert Levels in `index.html` nach `q.ageRange === stats.age` und verwendet ein Legacy-Format (`type`, `ageRange`, `text`, `answers`, `correct`, `explain`). Die neuen Aufgaben liegen im kanonischen Schema 1.4 (`prompt`, `payload.options`, `correctOptionIds`, `explanation`, `difficulty`, `competenceId`). Ohne Adapter und freigegebene Altersregel würden die Aufgaben nicht zuverlässig in die altersgefilterten Spielpools gelangen. Der Adapter muss IDs und Quellen erhalten.
3. **Runtime-/UX-Test:** Nach Adapterimplementierung sind Auswahl, Antwortprüfung, Erklärung, Fortschritt, Zufallsmischung und Persistenz auf den Zielgeräten zu testen.

## 8. Freigabeempfehlung

**Empfehlung:** Qualitätssicherung der 100 Aufgaben inhaltlich abschließen und den Bestand als `CONTENT_QA_COMPLETE – INTEGRATION_PENDING` markieren. Noch keine produktive App-Integration und keine Veröffentlichung. Der nächste konkrete Entwicklungsschritt ist ein separater Integrationsadapter samt Test-Suite. Das Altersmodell muss vor einem altersabhängigen Rollout entschieden werden; eine neutrale Integration ohne Altersfilter wäre nur nach expliziter Produktentscheidung zulässig.

**Nicht geändert:** Schema 1.4, Kompetenzregister V1.0, bestehende Nexoria-App, bestehende English-Explorer-Aufgaben. Alle 100 Aufgaben bleiben `draft`.
