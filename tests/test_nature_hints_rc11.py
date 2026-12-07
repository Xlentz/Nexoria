import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TASKS = ROOT / "public/content/knowledge/natur-umwelt/tasks.json"

class NatureHintsRC11Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tasks = json.loads(TASKS.read_text(encoding="utf-8"))

    def test_all_nature_tasks_have_at_least_one_hint(self):
        self.assertEqual(len(self.tasks), 98)
        self.assertTrue(all(isinstance(t.get("hints"), list) and t["hints"] for t in self.tasks))

    def test_hints_do_not_repeat_full_correct_option_or_expected_answer(self):
        for task in self.tasks:
            hint_text = " ".join(task.get("hints", [])).casefold()
            payload = task.get("payload", {})
            correct_ids = set(payload.get("correctOptionIds", []))
            for option in payload.get("options", []):
                answer = option.get("text", "").strip()
                if option.get("id") in correct_ids and len(answer) >= 5:
                    self.assertNotIn(answer.casefold(), hint_text, task["id"])
            expected = payload.get("expectedAnswer", "").strip()
            if len(expected) >= 5:
                self.assertNotIn(expected.casefold(), hint_text, task["id"])

    def test_task_ids_remain_unique(self):
        ids = [t["id"] for t in self.tasks]
        self.assertEqual(len(ids), len(set(ids)))

if __name__ == "__main__":
    unittest.main()
