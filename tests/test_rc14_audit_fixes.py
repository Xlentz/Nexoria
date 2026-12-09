import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANSA = 'nexoria:knowledge:fd66ec31-588d-5903-ab3d-864f9ede2c40'
BALANCE = 'nexoria:knowledge:4b78dccf-94d8-5ac5-a20f-13deac21bb5b'


def load_tasks(root: Path) -> dict:
    tasks = {}
    for path in sorted(root.glob('*/*/tasks.json')):
        for task in json.loads(path.read_text(encoding='utf-8')):
            tasks[task['id']] = task
    return tasks


def correct_texts(task):
    return [o['text'] for o in task['payload']['options'] if o['id'] in task['payload']['correctOptionIds']]


class RC14ContentFixesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.runtime = load_tasks(ROOT / 'public/content')
        cls.editorial = load_tasks(ROOT / 'content')

    def test_mansa_musa_question_asks_for_a_person_not_a_year(self):
        task = self.runtime[MANSA]
        self.assertNotIn('In welchem Jahr', task['prompt'])
        self.assertIn('Herrscher', task['prompt'])
        self.assertEqual(correct_texts(task), ['Mansa Musa'])
        # Every option is a ruler name, none is a year.
        self.assertFalse(any(re.fullmatch(r'\d{3,4}', o['text']) for o in task['payload']['options']))
        self.assertNotIn('Kankan Ture', [o['text'] for o in task['payload']['options']])

    def test_balance_question_does_not_contain_its_answer(self):
        task = self.runtime[BALANCE]
        self.assertEqual(correct_texts(task), ['Gleichgewicht'])
        self.assertNotIn('gleichgewicht', task['prompt'].lower())

    def test_corrected_tasks_have_bumped_content_versions(self):
        self.assertGreaterEqual(self.runtime[MANSA]['contentVersion'], 5)
        self.assertGreaterEqual(self.runtime[BALANCE]['contentVersion'], 2)

    def test_editorial_copy_carries_the_same_corrections(self):
        for task_id in (MANSA, BALANCE):
            runtime, editorial = self.runtime[task_id], self.editorial[task_id]
            for field in ('prompt', 'payload', 'contentVersion'):
                self.assertEqual(runtime[field], editorial[field], f'{task_id} {field}')


class RC14RuntimeFixesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.page = (ROOT / 'src/features/knowledge/KnowledgePage.tsx').read_text(encoding='utf-8')
        cls.content = (ROOT / 'src/features/knowledge/knowledgeContent.ts').read_text(encoding='utf-8')
        cls.start = (ROOT / 'src/features/start/StartPage.tsx').read_text(encoding='utf-8')
        cls.workflow = (ROOT / '.github/workflows/deploy-pages.yml').read_text(encoding='utf-8')

    def test_start_page_counts_only_published_failures(self):
        self.assertIn('loadPublishedKnowledgeTaskIds', self.start)
        self.assertIn('getOpenKnowledgeFailureCount(items, getLatestResultPerTask, publishedIds)', self.start)

    def test_learning_history_failure_does_not_block_knowledge_worlds(self):
        block = self.page.split('let allResults: StoredTaskResult[] = [];', 1)[1].split('setTasks(prioritizeLearningTasks', 1)[0]
        self.assertIn('try {', block)
        self.assertIn('getAllTaskResultsByTopic', block)
        self.assertIn('catch', block)

    def test_superseded_load_does_not_reset_state(self):
        load = self.page.split('async function load()', 1)[1].split('load()\n', 1)[0]
        first_state_write = load.index('set')
        self.assertLess(load.index('if (cancelled) return;'), first_state_write)
        self.assertNotIn('setTasks([])', load)

    def test_single_shared_world_catalogue(self):
        self.assertIn('export const KNOWLEDGE_WORLDS', self.content)
        self.assertNotIn('const KNOWLEDGE_WORLDS', self.page)

    def test_deploy_workflow_runs_quality_checks_before_build(self):
        order = [self.workflow.index(step) for step in (
            'npm ci', '-r requirements-content.txt', 'npm run validate:content',
            'npm test', 'npm run release:gate', 'npm run build')]
        self.assertEqual(order, sorted(order))


if __name__ == '__main__':
    unittest.main()
