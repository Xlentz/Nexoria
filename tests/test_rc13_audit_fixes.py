import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
KNOWLEDGE = ROOT / 'public/content/knowledge'
LOGIC = ROOT / 'public/content/logic'


def load_world(root: Path, slug: str):
    return json.loads((root / slug / 'tasks.json').read_text(encoding='utf-8'))


class RC13AuditFixesTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.knowledge_files = list(KNOWLEDGE.glob('*/tasks.json'))
        cls.logic_files = list(LOGIC.glob('*/tasks.json'))
        cls.knowledge = [task for path in cls.knowledge_files for task in json.loads(path.read_text(encoding='utf-8'))]
        cls.logic = [task for path in cls.logic_files for task in json.loads(path.read_text(encoding='utf-8'))]
        cls.knowledge_by_id = {task['id']: task for task in cls.knowledge}
        cls.logic_by_id = {task['id']: task for task in cls.logic}
        # Since RC14 the content filter lives in knowledgeContent.ts; both files form the knowledge runtime.
        cls.knowledge_page = '\n'.join((ROOT / 'src/features/knowledge' / name).read_text(encoding='utf-8')
                                       for name in ('KnowledgePage.tsx', 'knowledgeContent.ts'))
        cls.thinking_page = '\n'.join((ROOT/'src/features/logic/{}'.format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.app = (ROOT / 'src/app/App.tsx').read_text(encoding='utf-8')
        cls.worker = (ROOT / 'public/sw.js').read_text(encoding='utf-8')

    def test_kloster_answer_key_matches_explanation(self):
        task = self.knowledge_by_id['nexoria:knowledge:38ca6139-0661-5755-a608-f849a486f906']
        self.assertEqual(task['payload']['correctOptionIds'], ['a'])
        correct = [o['text'] for o in task['payload']['options'] if o['id'] in task['payload']['correctOptionIds']]
        self.assertTrue(any('Abschriften' in value for value in correct))

    def test_open_standards_question_is_about_interoperability(self):
        task = self.knowledge_by_id['nexoria:knowledge:8c05f7a1-2cd8-5f9e-8f91-bff666bbf739']
        self.assertIn('offene Internetstandards', task['prompt'])
        correct = [o['text'] for o in task['payload']['options'] if o['id'] in task['payload']['correctOptionIds']]
        self.assertTrue(any('zusammenarbeiten' in value.lower() or 'unterschiedliche' in value.lower() for value in correct))

    def test_runtime_accepts_only_published_tasks(self):
        for source in (self.thinking_page, self.knowledge_page):
            self.assertIn("item.status !== 'published'", source)
            self.assertNotIn("nexoriaTest", source)
            self.assertNotIn("[TEST]", source)
        self.assertIn('data.filter((item): item is ThinkingTask => isValidThinkingTask', self.thinking_page)
        self.assertIn('data.filter((item): item is ContentTask => isPublishedKnowledgeTask', self.knowledge_page)

    def test_short_answer_normalization_and_variants(self):
        task = self.logic_by_id['nexoria:thinking:a7d6a602-d004-4af9-92b7-8abab0c22673']
        # RC27: als Auswahlaufgabe, damit niemand einen ganzen Satz eintippen muss
        correct = task['payload']['correctOptionIds'][0]
        self.assertEqual(next(o['text'] for o in task['payload']['options'] if o['id'] == correct), 'Der rote Ball liegt nicht in der Kiste.')
        for task in self.logic:
            if task['contentType'] == 'short-answer':
                self.assertIn('collapse-whitespace', task['payload']['normalization'], task['title'])

    def test_ambiguous_admission_task_now_states_actual_entry(self):
        task = self.logic_by_id['nexoria:thinking:4495e303-2d3d-463a-acfc-39481d7d4e13']
        self.assertIn('hat den Leseraum betreten', task['prompt'])

    def test_no_external_source_links_in_the_app(self):
        # Seit RC21 sind Quellen interner Rechercheleg und werden nicht mehr verlinkt.
        # Falls künftig externe Links erscheinen, müssen sie rel="noopener noreferrer" tragen.
        self.assertNotIn('target="_blank"', self.knowledge_page)

    def test_navigation_uses_canonical_page_hash_without_test_query_mode(self):
        self.assertIn("window.history.pushState(null, '', `${window.location.pathname}#wissen`)", self.knowledge_page)
        self.assertIn("window.history.pushState(null, '', `${window.location.pathname}#${page}`)", self.app)
        self.assertNotIn('nexoriaTest', self.app)
        self.assertNotIn('testModeQuery', self.app)
        self.assertIn('event.preventDefault()', self.app)

    def test_service_worker_uses_network_first_for_content_and_scoped_cache_cleanup(self):
        self.assertIn("const isContentJson = relativePath.startsWith('content/')", self.worker)
        self.assertIn('const response = await fetch(request);', self.worker)
        self.assertIn("name.startsWith('nexoria-shell-')", self.worker)
        self.assertIn("status: 503", self.worker)
        self.assertIn('./content/logic/logic-reasoning/tasks.json', self.worker)

    def test_source_names_no_longer_replace_subject_knowledge_in_prompts(self):
        prompts = [task['prompt'].lower() for task in self.knowledge]
        banned = ('laut planet schule', 'laut umweltbundesamt', 'laut unesco', 'laut metropolitan museum', 'in der chronologie des metropolitan museum')
        self.assertFalse([prompt for prompt in prompts if any(term in prompt for term in banned)])

    def test_release_statuses_are_not_promoted_by_audit_fixes(self):
        statuses = {}
        all_tasks = self.knowledge + self.logic
        for task in all_tasks:
            statuses[task['status']] = statuses.get(task['status'], 0) + 1
        self.assertEqual(len(all_tasks), 842)
        self.assertEqual(statuses, {'published': 808, 'retired': 34})

    def test_every_content_id_is_unique(self):
        ids = [task['id'] for task in self.knowledge + self.logic]
        self.assertEqual(len(ids), len(set(ids)))


if __name__ == '__main__':
    unittest.main()
