"""RC28: Denkwerkstatt merkt sich den Fortschritt je Denkbereich."""
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
read = lambda rel: (ROOT / rel).read_text(encoding='utf-8')


class ThinkingResumeTests(unittest.TestCase):
    def setUp(self):
        self.page = read('src/features/logic/ThinkingPage.tsx')
        self.store = read('src/features/logic/thinkingProgress.ts')

    def test_progress_saved_after_each_answer(self):
        self.assertIn("THINKING_PROGRESS_KEY = 'nexoria.denken.v1'", self.store)
        self.assertIn('saveThinkingProgress(task.categoryId', self.page)
        self.assertIn('clearThinkingProgress(task.categoryId)', self.page)  # nach der letzten Aufgabe

    def test_resume_and_restart_offered(self):
        self.assertIn('Weitermachen bei Aufgabe', self.page)
        self.assertIn('Von vorne beginnen', self.page)
        self.assertIn('Weiter bei Aufgabe', self.page)  # Karte in der Übersicht
        self.assertIn('Unterbrechen', self.page)

    def test_resume_by_task_id(self):
        self.assertIn('taskIds.indexOf(progress.nextTaskId)', self.store)

    def test_reset_clears_thinking_progress(self):
        self.assertIn('removeItem(THINKING_PROGRESS_KEY)', read('src/app/App.tsx'))

    def test_start_page_opens_last_thinking_area(self):
        self.assertIn("onOpen('denken', { bereich: latestThinking.id })", read('src/features/start/StartPage.tsx'))
        self.assertIn("get('bereich')", self.page)


if __name__ == '__main__':
    unittest.main()
