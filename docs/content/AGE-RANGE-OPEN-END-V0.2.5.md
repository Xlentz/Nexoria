# Nexoria V0.2.5 – Offenes Altersende

- `ageRange.min` bleibt Pflichtfeld.
- `ageRange.max` ist ab V1.0 des Content-Schemas optional.
- Fehlt `max`, gilt die Zielgruppe ab `min` Jahren ohne künstliche Altersobergrenze.
- Die 8–10- und 11–14-Jahre-Zielgruppen bleiben unverändert.
- Die acht Aufgaben mit Mindestalter ab 15 Jahren wurden auf offene Altersbereiche umgestellt.
- Validator, TypeScript-Typ und Altersanzeige in der App wurden angepasst.
- Ein automatisierter Test deckt offene Altersbereiche ab.

Status: Schema- und Content-Tests ausführen; vollständigen App-Build separat nachweisen.
