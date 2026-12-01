import { EmptyPanel, PageHeading } from '../shared';

export function ThinkingPage() {
  return (
    <>
      <PageHeading page="denken" />
      <EmptyPanel
        icon="brain"
        title="Dein Denkraum"
        text="Hier entstehen Logikaufgaben, Muster, Rätselketten und strategische Herausforderungen. Jede Aufgabe wird später mit einer nachvollziehbaren Erklärung ergänzt."
      />
    </>
  );
}
