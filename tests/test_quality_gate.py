import unittest
import sys
from pathlib import Path

# Make the scripts module importable in local runs and GitHub Actions.
PROJECT_ROOT = Path(__file__).resolve().parents[1]
SCRIPTS_DIR = PROJECT_ROOT / "scripts"
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

from quality_gate import norm, inspect

class QualityGateTests(unittest.TestCase):
    def test_normalization_trims_and_folds_case(self):
        self.assertEqual(norm("  WURZEL  ", ["trim","case-insensitive"]), "wurzel")
    def test_short_answer_expected_must_be_accepted(self):
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Was?","explanation":"Eine hinreichend ausführliche Erklärung der Antwort.","learningObjective":"Lernziel","difficulty":"easy","ageRange":{"min":8},"sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"short-answer","payload":{"expectedAnswer":"Wurzel","acceptedAnswers":["Wurzeln"],"normalization":["trim","case-insensitive"]}}
        issues,_=inspect([task])
        self.assertTrue(any("expectedAnswer fehlt" in x for x in issues))
    def test_short_answer_expected_in_answer_set(self):
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Was?","explanation":"Eine hinreichend ausführliche Erklärung der Antwort.","learningObjective":"Lernziel","difficulty":"easy","ageRange":{"min":8},"sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"short-answer","payload":{"expectedAnswer":"Wurzel","acceptedAnswers":["Wurzel","Wurzeln"],"normalization":["trim","case-insensitive"]}}
        issues,_=inspect([task])
        self.assertFalse(any("expectedAnswer fehlt" in x for x in issues))

if __name__=="__main__": unittest.main()
