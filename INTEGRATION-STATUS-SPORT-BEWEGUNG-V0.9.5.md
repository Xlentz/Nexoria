# Integrationsstatus – Sport & Bewegung

## Umfang
- Ausgangsbasis: Nexoria V0.9.4 – Technik & Digitales
- Zielversion: V0.9.5
- Neue Wissenswelt: Sport & Bewegung (`knowledge.sport-movement`)
- Aufgaben: 100, alle `draft`

## Technische Einbindung
1. Content-Datei in `public/content/knowledge/sport-bewegung/tasks.json`
2. Wissenswelt in `KnowledgePage.tsx`
3. Offline-Precache in `scripts/generate-sw.mjs`
4. Batch-Originale, Quellenregister und Claim-Mappings mitgeliefert
5. Integrationstest ergänzt

## Qualitätsgrenzen
- `draft`-Aufgaben werden in der App geladen, damit die vereinbarte Live-Prüfung möglich ist.
- `draft` bedeutet nicht fachlich freigegeben oder veröffentlicht.
- Der offizielle Validator und das Quality Gate prüfen Struktur und deterministische Regeln, nicht die vollständige fachliche Richtigkeit.
- Die Nutzerprüfung bleibt offen.

## Rollback
Die unveränderte V0.9.4 liegt als separate Ausgangsversion vor. Für einen Rollback kann diese Version wiederhergestellt werden; die neue Version überschreibt keine bestehenden Content-Dateien.
