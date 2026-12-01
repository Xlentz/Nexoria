import { EmptyPanel, PageHeading } from '../shared';

export function KnowledgePage() {
  return (
    <>
      <PageHeading page="wissen" />
      <EmptyPanel
        icon="book"
        title="Deine Wissenswelten"
        text="Die Wissensbereiche werden als eigenständige, erweiterbare Sammlung angelegt. Hier findest du später Themen, Aufgaben und verständliche Erklärungen."
      />
    </>
  );
}
