# Nexoria – Sport & Bewegung: Themen- und Kompetenzstruktur V1.0

**Kategorie-ID:** `knowledge.sport-movement`  
**Zielbestand:** 100 Aufgaben in vier Batches à 25  
**Stand:** 05.12.2026

## Verbindliche Abgrenzung zum Altbestand

Die bisherige Legacy-Kategorie „Sport & Spiel“ enthält bereits 122 Aufgaben. Sie deckt zahlreiche Sportarten, Grundregeln, Ausrüstungsgegenstände, Maße, Punktesysteme, Olympia-Grundwissen sowie fortgeschrittene Trainingsbegriffe ab. Die neue Wissenswelt darf diese Fragen nicht lediglich umformulieren. Vor allem zu vermeiden sind Wiederholungen zu Fußballspielerzahl/Abseits/Elfmeter, Basketballkorb/Slam Dunk, Tennis-Scoring/Grand Slam, Schwimmen, Marathon, Triathlon, Darts, Eishockey, Rugby, Gewichtheben, Olympiaperiodik, VO₂max, Periodisierung, Superkompensation, Tapering und bekannten Taktikbegriffen.

Die vier neuen Batches ergänzen den Bestand deshalb mit systematischem Grundlagenwissen und gesellschaftlichen Perspektiven. Sportartspezifische Regel- und Rekordfragen bleiben vorerst im vorhandenen Bestand.

## Vier-Batch-Struktur

| Batch | Thema | Fokus | Abgrenzung |
|---|---|---|---|
| 01 | Körper & Bewegung | Motorik, Fähigkeiten/Fertigkeiten, Bewegungsapparat, grundlegende Körperfunktionen, Aufwärmen/Cool-down | Keine Diagnosen, Trainingspläne oder Leistungsnormen |
| 02 | Training, Fitness & Regeneration | Belastung, Anpassung, Trainingsprinzipien, Erholung, Fitnessverständnis | Keine Wiederholung fortgeschrittener Altbegriffe wie VO₂max, Periodisierung oder Superkompensation |
| 03 | Sportgeschichte & internationale Sportbewegung | historische Entwicklung, olympische/paralympische Bewegung, Institutionen und ausgewählte Wendepunkte | Keine bloßen Olympia-Jahreszahlen, Rekorde oder aktuelle Medaillenspiegel |
| 04 | Fair Play, Inklusion & Sportgesellschaft | Fairness, Teilhabe, Klassifizierung, Sportvereine/Verbände, Integrität und gesellschaftliche Rolle | Keine ungesicherten Werturteile, keine stereotype Darstellung von Behinderung oder Geschlecht |

## Topic-IDs

- `sport.movement-body` – Körper & Bewegung
- `sport.training-fitness` – Training, Fitness & Regeneration
- `sport.history-olympics` – Sportgeschichte & internationale Sportbewegung
- `sport.fairplay-society` – Fair Play, Inklusion & Sportgesellschaft

## Kompetenz-IDs

- `sport.movement-body.concepts` – Bewegungsbegriffe verstehen (`sport.movement-body`)
- `sport.movement-body.motor-skills` – Motorische Fähigkeiten und Fertigkeiten unterscheiden (`sport.movement-body`)
- `sport.movement-body.body-systems` – Körperfunktionen in Bewegung beschreiben (`sport.movement-body`)
- `sport.movement-body.movement-preparation` – Bewegung vorbereiten und abschließen (`sport.movement-body`)
- `sport.training-fitness.training-principles` – Trainingsgrundlagen einordnen (`sport.training-fitness`)
- `sport.training-fitness.recovery` – Belastung und Erholung unterscheiden (`sport.training-fitness`)
- `sport.history-olympics.history` – Sportgeschichte einordnen (`sport.history-olympics`)
- `sport.history-olympics.movement-structures` – Internationale Sportbewegung verstehen (`sport.history-olympics`)
- `sport.fairplay-society.fair-play` – Fairness und sportliche Integrität beurteilen (`sport.fairplay-society`)
- `sport.fairplay-society.inclusion` – Inklusion und Teilhabe im Sport erklären (`sport.fairplay-society`)
- `sport.fairplay-society.organisation` – Sportorganisation und gesellschaftliche Rolle verstehen (`sport.fairplay-society`)

## Taxonomie-Hinweis

Die sportwissenschaftliche Einteilung motorischer Fähigkeiten ist nicht in allen Modellen identisch. Der MoMo-Bericht unterscheidet Ausdauer, Kraft, Schnelligkeit, Koordination und Beweglichkeit und erläutert zugleich unterschiedliche Systematisierungsansätze. Das Deutsche Sportabzeichen des Landessportbundes Brandenburg führt dagegen vier Disziplingruppen (Ausdauer, Kraft, Schnelligkeit, Koordination). Diese beiden Ordnungen dürfen nicht vermischt oder als widersprüchliche Tatsachen dargestellt werden. Aufgaben müssen jeweils benennen, auf welches Modell sie sich beziehen.

## Produktionsregeln

- Jede Aufgabe erhält genau eine primäre `topicId` und `competenceId`.
- Altersbereiche und Schwierigkeit werden getrennt bewertet.
- Keine Trainings- oder Gesundheitsanweisung an Einzelpersonen.
- Keine aktuellen Rekorde, Saisonstände oder schnell veraltenden Zahlen im Grundbestand.
- Alle Aufgaben starten als `draft`.
- Claim-Mapping muss bei der Aufgabenproduktion konkrete Fundstellen und Support-Level enthalten.
