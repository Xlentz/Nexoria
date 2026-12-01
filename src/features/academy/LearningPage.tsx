import { EmptyPanel, PageHeading } from '../shared';

export function LearningPage() {
  return (
    <>
      <PageHeading page="lernen" />
      <EmptyPanel
        icon="graduation"
        title="Deine Lernakademie"
        text="Hier werden künftig Lerngebiete, Themen und Lernziele gebündelt. Die Inhalte können schrittweise ergänzt und an deinen Lernstand angepasst werden."
      />
    </>
  );
}
