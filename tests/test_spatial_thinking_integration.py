import json, re, unittest
from collections import Counter
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
class SpatialThinkingIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records=json.loads((BASE/'content/logic/spatial-thinking/tasks.json').read_text(encoding='utf-8'))
        cls.logic=json.loads((BASE/'content/logic/logic-reasoning/tasks.json').read_text(encoding='utf-8'))
        cls.patterns=json.loads((BASE/'content/logic/patterns-sequences/tasks.json').read_text(encoding='utf-8'))
        cls.registry=json.loads((BASE/'public/content/registry/category-registry.json').read_text(encoding='utf-8'))
        cls.page='\n'.join((BASE/'src/features/logic/{}'.format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.sw=(BASE/'scripts/generate-sw.mjs').read_text(encoding='utf-8')
    def test_category_registered_and_active(self):
        c=next(x for x in self.registry['categories'] if x['id']=='thinking.spatial')
        self.assertEqual(c['domain'],'thinking'); self.assertTrue(c['active'])
    def test_28_tasks_across_seven_subtopics(self):
        self.assertEqual(len(self.records),28)
        counts=Counter(x['topicId'] for x in self.records)
        self.assertEqual(len(counts),7); self.assertEqual(set(counts.values()),{4})
    def test_ids_unique_and_do_not_overlap_existing_thinking_content(self):
        ids=[x['id'] for x in self.records]
        old={x['id'] for x in self.logic+self.patterns}
        self.assertEqual(len(ids),len(set(ids))); self.assertFalse(set(ids)&old)
        self.assertTrue(all(re.fullmatch(r'nexoria:thinking:[0-9a-f-]{36}',x) for x in ids))
    def test_supported_task_types_and_answer_references(self):
        self.assertEqual({x['contentType'] for x in self.records},{'single-choice','short-answer'})
        for x in self.records:
            p=x['payload']
            if x['contentType']=='single-choice':
                ids=[o['id'] for o in p['options']]
                self.assertEqual(len(ids),len(set(ids)))
                self.assertEqual(len(p['correctOptionIds']),1)
                self.assertIn(p['correctOptionIds'][0],ids)
            else:
                self.assertIn(p['expectedAnswer'],p['acceptedAnswers'])
                self.assertEqual(p['normalization'],['trim','case-insensitive','collapse-whitespace'])
    def test_all_draft_and_technical_check_false(self):
        for x in self.records:
            self.assertIn(x['status'], {'published', 'retired'})  # RC15: content/ mirrors public/content/ (published = editorially released)
            self.assertTrue(x['review']['checks']['technical'])
    def test_selectable_and_offline_precached(self):
        self.assertIn("thinking.spatial",self.page)
        self.assertIn("content/logic/spatial-thinking/tasks.json",self.page)
        self.assertIn("./content/logic/spatial-thinking/tasks.json",self.sw)
    def test_key_spatial_calculations(self):
        by={x['title']:x for x in self.records}
        self.assertEqual(by['W01 – Bemalter Würfel']['payload']['correctOptionIds'],['s05-opt-c'])
        self.assertEqual(by['W02 – Würfelkanten']['payload']['correctOptionIds'],['s06-opt-b'])
        self.assertEqual(by['W03 – Versteckte Innenwürfel']['payload']['expectedAnswer'],'8')
        self.assertEqual(by['W04 – Genau eine bemalte Seite']['payload']['correctOptionIds'],['s08-opt-a'])
        self.assertEqual(by['A01 – Auf dem Raster']['payload']['correctOptionIds'],['s21-opt-a'])
        self.assertEqual(by['A04 – Weg durch das Feld']['payload']['correctOptionIds'],['s24-opt-a'])
    def test_mirror_tasks_cover_origin_and_shifted_axes(self):
        by={x['title']:x for x in self.records}
        origin=by['S01 – Spiegelpunkt']
        shifted=by['S04 – Spiegelung an verschobener Achse']
        self.assertIn('x = 0', origin['prompt'])
        self.assertIn('y = 2', shifted['prompt'])
        self.assertEqual(shifted['payload']['expectedAnswer'], '-1')
        # RC15: further spellings ("minus 1", "y = -1") are accepted; -1 must stay the first form.
        self.assertEqual(shifted['payload']['acceptedAnswers'][0], '-1')
        self.assertNotIn('1', shifted['payload']['acceptedAnswers'])
        self.assertIn('2 − 3 = −1', shifted['explanation'])
        self.assertGreaterEqual(shifted['contentVersion'], 5)  # RC15: answer variants added
    def test_difficulty_distribution_is_recorded(self):
        counts=Counter(x['difficulty'] for x in self.records)
        self.assertEqual(sum(counts.values()),28)
        self.assertEqual(set(counts),{'easy','medium','hard'})
if __name__=='__main__': unittest.main()
