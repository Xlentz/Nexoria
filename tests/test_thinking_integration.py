import json, re, unittest
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]

class ThinkingIntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = json.loads((BASE/"public/content/logic/logic-reasoning/tasks.json").read_text(encoding="utf-8"))
        cls.registry = json.loads((BASE/"public/content/registry/category-registry.json").read_text(encoding="utf-8"))
        cls.thinking_page = (BASE/"src/features/logic/ThinkingPage.tsx").read_text(encoding="utf-8")
        cls.sw_generator = (BASE/"scripts/generate-sw.mjs").read_text(encoding="utf-8")

    def test_category_exists_and_is_active(self):
        category = next(x for x in self.registry["categories"] if x["id"] == "thinking.logic-reasoning")
        self.assertEqual(category["domain"], "thinking")
        self.assertTrue(category["active"])

    def test_pilot_contains_eight_validly_routed_tasks(self):
        self.assertEqual(len(self.records), 8)
        self.assertEqual({x["categoryId"] for x in self.records}, {"thinking.logic-reasoning"})
        self.assertTrue(all(x["domain"] == "thinking" for x in self.records))
        self.assertTrue(all(x["topicId"].startswith("thinking.logic.") for x in self.records))
        self.assertTrue(all(x["competenceId"].startswith("thinking.logic.") for x in self.records))

    def test_payload_types_are_supported_by_the_thinking_ui(self):
        self.assertEqual({x["contentType"] for x in self.records}, {"single-choice", "short-answer"})
        self.assertIn("single-choice", self.thinking_page)
        self.assertIn("short-answer", self.thinking_page)

    def test_learning_results_use_existing_local_storage_service(self):
        self.assertIn("saveTaskResult", self.thinking_page)
        self.assertIn("correct_supported", self.thinking_page)
        self.assertIn("correct_independent", self.thinking_page)

    def test_pilot_content_is_precached_for_offline_use(self):
        self.assertIn("./content/logic/logic-reasoning/tasks.json", self.sw_generator)

if __name__ == "__main__":
    unittest.main()
