import json, unittest
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
LOGIC=BASE/'public/content/logic'

class ThinkingRC9QualityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records=[]
        for folder in ['logic-reasoning','patterns-sequences','spatial-thinking','strategy-planning','brain-teasers']:
            cls.records += json.loads((LOGIC/folder/'tasks.json').read_text(encoding='utf-8'))
        cls.by_title={x['title']:x for x in cls.records}
        cls.page=(BASE/'src/features/logic/ThinkingPage.tsx').read_text(encoding='utf-8')
        cls.schema=json.loads((BASE/'schemas/content-1.4.schema.json').read_text(encoding='utf-8'))

    def test_all_142_tasks_have_junior_pilot_age_range_and_schema_14(self):
        self.assertEqual(len(self.records),142)
        for task in self.records:
            self.assertEqual(task['schemaVersion'],'1.4',task['title'])
            self.assertEqual(task['ageRange'],{'min':8,'max':10},task['title'])
            self.assertEqual(task['status'],'draft',task['title'])

    def test_ui_orders_tasks_by_increasing_difficulty(self):
        self.assertIn('orderThinkingTasks(valid)',self.page)
        self.assertIn('thinkingTaskOrder',self.page)

    def test_ui_does_not_enforce_two_word_answer_limit(self):
        self.assertIn('Deine Antwort</span>',self.page)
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
