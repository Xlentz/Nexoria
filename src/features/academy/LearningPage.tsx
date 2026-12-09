import { EmptyPanel, PageHeading } from '../shared';

// Platzhalter: Die Lernakademie ist für eigenständige schulische Lernthemen
// vorgesehen und bewusst unabhängig von Wissenswelten und Denkraum.
export function LearningPage() {
  return (
    <>
      <PageHeading page="lernen" />
      <EmptyPanel
        icon="graduation"
        title="Schulische Lernthemen"
        text="Hier entstehen eigene Lernbereiche zu schulischen Themen. Sie sind unabhängig von den Wissenswelten und dem Denkraum und werden schrittweise ergänzt."
      />
    </>
  );
}
