import json, unittest
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
LOGIC=BASE/'content/logic'

class ThinkingRC9QualityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records=[]
        for folder in ['logic-reasoning','patterns-sequences','spatial-thinking','strategy-planning','brain-teasers']:
            cls.records += json.loads((LOGIC/folder/'tasks.json').read_text(encoding='utf-8'))
        cls.by_title={x['title']:x for x in cls.records}
        cls.page='\n'.join((BASE/'src/features/logic/{}'.format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.schema=json.loads((BASE/'schemas/content-1.4.schema.json').read_text(encoding='utf-8'))

    def test_all_142_tasks_have_schema_14_and_calibrated_age_ranges(self):
        self.assertEqual(len(self.records),142)
        age_overrides = {
            'nexoria:thinking:d8df806f-7eed-4ca0-8f2c-f56489e3b67f': {'min':11,'max':14},
            'nexoria:thinking:d1e4bf9d-c3a8-4787-8a39-1b7425d8d57b': {'min':11,'max':14},
            'nexoria:thinking:e45ce0c4-4f10-404c-a199-0d990b138ddd': {'min':11,'max':14},
            'nexoria:thinking:5e952c44-76b5-4ce7-85e8-b06ff3a2f4f2': {'min':11,'max':14},
            'nexoria:thinking:24629774-08f1-4ab5-894a-49674ad03d86': {'min':11,'max':14},
            'nexoria:thinking:24d5bb98-98df-4947-a283-41c5b8fd2860': {'min':11,'max':14},
            'nexoria:thinking:df42deb9-0399-4fdc-b054-5f314c4d7ae3': {'min':11,'max':14},
            'nexoria:thinking:3d66b203-3d66-45a9-ade4-6656330ecf83': {'min':15,'max':99},
            'nexoria:thinking:88a2c46e-7f46-428b-812e-539a50e32a0f': {'min':15,'max':99},
        }
        for task in self.records:
            self.assertEqual(task['schemaVersion'],'1.4',task['title'])
            expected_age = age_overrides.get(task['id'], {'min':8,'max':10})
            self.assertEqual(task['ageRange'],expected_age,task['title'])
            self.assertIn(task['status'], {'published', 'retired'}, task['title'])  # RC15: content/ mirrors public/content/

    def test_ui_orders_tasks_by_increasing_difficulty(self):
        self.assertIn('orderThinkingTasks(valid)',self.page)
        self.assertIn('thinkingTaskOrder',self.page)

    def test_ui_does_not_enforce_two_word_answer_limit(self):
        self.assertEqual(self.page.count('Deine Antwort'),1)  # RC27: nur als Beschriftung, nicht zusätzlich als Platzhalter
        self.assertNotIn('maximal zwei Wörter',self.page)
        self.assertIn('maxLength={120}',self.page)

    def test_logic_puzzle_closes_the_person_set(self):
        task=self.by_title['L28 – Der fehlende Schlüssel']
        self.assertIn('ausschließlich Ava, Ben und Cem',task['prompt'])

    def test_pattern_block_has_fixed_start_and_no_cyclic_shift(self):
        task=self.by_title['M23 – Fehler im Symbolblock']
        self.assertIn('nicht zyklisch verschoben',task['prompt'])

    def test_seating_task_requires_actual_spatial_inference(self):
        task=self.by_title['A02 – Sitzordnung']
        self.assertEqual(task['payload']['expectedAnswer'],'Nils')
        self.assertNotIn('Tom sitzt direkt gegenüber von Lea',task['prompt'])

    def test_weighing_explanations_cover_all_branches(self):
        for title in ['K05 – Neun Kugeln','K07 – Siebenundzwanzig Kugeln','K08 – Zwölf Münzen']:
            explanation=self.by_title[title]['explanation'].lower()
            self.assertIn('gleichgewicht',explanation,title)
            self.assertIn('schwerer',explanation,title)
            self.assertTrue(any(term in explanation for term in ['eine gegen eine','dritte wägung','zuletzt']),title)


    def test_correct_answer_text_is_not_repeated_verbatim_in_hints(self):
        def normalize(value):
            return ' '.join(str(value).casefold().split())
        for task in self.records:
            if task['contentType']=='short-answer':
                answers=[task['payload']['expectedAnswer']]
            else:
                answers=[o['text'] for o in task['payload']['options'] if o['id'] in task['payload']['correctOptionIds']]
            for answer in answers:
                answer=normalize(answer)
                if len(answer)>=4:
                    for hint in task['hints']:
                        self.assertNotIn(answer,normalize(hint),task['title'])

    def test_short_answer_values_fit_input_length(self):
        for task in self.records:
            if task['contentType']=='short-answer':
                self.assertLessEqual(len(task['payload']['expectedAnswer']),120,task['title'])

    def test_symbol_block_has_one_unique_incorrect_option(self):
        task=self.by_title['M23 – Fehler im Symbolblock']
        self.assertEqual(task['payload']['correctOptionIds'],['m23-opt-a'])
        texts=[option['text'] for option in task['payload']['options']]
        self.assertEqual(len(texts),len(set(texts)))
        self.assertEqual(len(texts[2].split(' – ')),9)

    def test_all_five_categories_have_age_range(self):
        self.assertTrue(all('ageRange' in task for task in self.records))

if __name__=='__main__': unittest.main()
