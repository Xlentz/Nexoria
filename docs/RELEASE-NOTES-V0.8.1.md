# Nexoria V0.8.1 – Build-Korrektur

## Fehlerbehebung
- TypeScript-Import für `DifficultyLevel` in `KnowledgePage.tsx` ergänzt.
- Der Typ wird aus `src/storage/learning.ts` importiert, wo er definiert und bereits in der Lernhistorie verwendet wird.
- Keine Änderung an Auswahl-, Schwierigkeits-, Rotations- oder Persistenzlogik.

## Anlass
GitHub Actions meldete: `Cannot find name 'DifficultyLevel'` in `src/features/knowledge/KnowledgePage.tsx`.
