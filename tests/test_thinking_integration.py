import json, re, unittest, itertools
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]

class ThinkingIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = json.loads((BASE/"public/content/logic/logic-reasoning/tasks.json").read_text(encoding="utf-8"))
        cls.registry = json.loads((BASE/"public/content/registry/category-registry.json").read_text(encoding="utf-8"))
        cls.thinking_page = '\n'.join((BASE/"src/features/logic/{}".format(name)).read_text(encoding='utf-8') for name in ('ThinkingPage.tsx', 'thinkingContent.ts'))  # RC15: catalogue moved to thinkingContent.ts
        cls.sw_generator = (BASE/"scripts/generate-sw.mjs").read_text(encoding="utf-8")

    def test_category_exists_and_is_active(self):
        category = next(x for x in self.registry["categories"] if x["id"] == "thinking.logic-reasoning")
        self.assertEqual(category["domain"], "thinking")
        self.assertTrue(category["active"])

    def test_pilot_contains_thirty_validly_routed_tasks(self):
        self.assertEqual(len(self.records), 30)
        self.assertEqual({x["categoryId"] for x in self.records}, {"thinking.logic-reasoning"})
        self.assertTrue(all(x["domain"] == "thinking" for x in self.records))
        self.assertTrue(all(x["topicId"].startswith("thinking.logic.") for x in self.records))
        self.assertTrue(all(x["competenceId"].startswith("thinking.logic.") for x in self.records))

    def test_all_five_modules_have_six_tasks(self):
        expected = {
            "thinking.logic.statements", "thinking.logic.deduction", "thinking.logic.assignment",
            "thinking.logic.truth-lies", "thinking.logic.detective"
        }
        self.assertEqual(set(Counter(x["topicId"] for x in self.records)), expected)
        self.assertEqual(set(Counter(x["topicId"] for x in self.records).values()), {6})

    def test_ids_are_unique_and_stable_uuid_records(self):
        ids = [x["id"] for x in self.records]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertTrue(all(re.fullmatch(r"nexoria:thinking:[0-9a-f-]{36}", x) for x in ids))

    def test_payload_types_are_supported_by_the_thinking_ui(self):
        self.assertEqual({x["contentType"] for x in self.records}, {"single-choice", "short-answer"})
        self.assertIn("single-choice", self.thinking_page)
        self.assertIn("short-answer", self.thinking_page)

    def test_answer_references_and_short_answer_acceptance_are_consistent(self):
        for task in self.records:
            payload = task["payload"]
            if task["contentType"] == "single-choice":
                option_ids = [x["id"] for x in payload["options"]]
                self.assertEqual(len(option_ids), len(set(option_ids)))
                self.assertEqual(len(payload["correctOptionIds"]), 1)
                self.assertIn(payload["correctOptionIds"][0], option_ids)
            else:
                self.assertIn(payload["expectedAnswer"], payload["acceptedAnswers"])
                self.assertEqual(payload["normalization"], ["trim", "case-insensitive", "collapse-whitespace"])

    def test_learning_results_use_existing_local_storage_service(self):
        self.assertIn("saveTaskResult", self.thinking_page)
        self.assertIn("correct_supported", self.thinking_page)
        self.assertIn("correct_independent", self.thinking_page)

    def test_pilot_content_is_precached_for_offline_use(self):
        self.assertIn("./content/logic/logic-reasoning/tasks.json", self.sw_generator)

    def test_difficulty_distribution_is_balanced(self):
        counts = Counter(x["difficulty"] for x in self.records)
        self.assertEqual(counts, {"easy": 12, "medium": 11, "hard": 7})

    def test_three_box_truth_puzzle_has_unique_solution(self):
        solutions = []
        for key in "ABC":
            statements = [key != "A", key == "A", key != "B"]
            if sum(statements) == 1:
                solutions.append(key)
        self.assertEqual(solutions, ["B"])

    def test_cookie_statements_do_not_identify_a_unique_taker(self):
        # Alex: Ben took it. Ben: I did not take it.
        valid = []
        for taker in ("Alex", "Ben"):
            alex_says_true = taker == "Ben"
            ben_says_true = taker != "Ben"
            if int(alex_says_true) + int(ben_says_true) == 1:
                valid.append(taker)
        self.assertEqual(valid, ["Alex", "Ben"])
        task = next(x for x in self.records if x["title"].startswith("L22 –"))
        correct = task["payload"]["correctOptionIds"][0]  # RC27: Auswahlaufgabe
        self.assertEqual(next(o["text"] for o in task["payload"]["options"] if o["id"] == correct), "Es lässt sich nicht bestimmen.")

    def test_contradictory_pet_assignment_is_detected(self):
        # Mia=cat; Noah!=dog; Leon!=dog; all pets distinct. No permutation satisfies all constraints.
        valid = []
        for noah, leon in itertools.permutations(("dog", "fish"), 2):
            assignment = {"Mia": "cat", "Noah": noah, "Leon": leon}
            if assignment["Noah"] != "dog" and assignment["Leon"] != "dog":
                valid.append(assignment)
        self.assertEqual(valid, [])

if __name__ == "__main__":
    unittest.main()
