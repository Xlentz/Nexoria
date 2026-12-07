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
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Was?","explanation":"Eine hinreichend ausführliche Erklärung der Antwort.","learningObjective":"Lernziel","difficulty":"easy","sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"short-answer","payload":{"expectedAnswer":"Wurzel","acceptedAnswers":["Wurzeln"],"normalization":["trim","case-insensitive"]}}
        issues,_=inspect([task])
        self.assertTrue(any("expectedAnswer fehlt" in x for x in issues))
    def test_short_answer_expected_in_answer_set(self):
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Was?","explanation":"Eine hinreichend ausführliche Erklärung der Antwort.","learningObjective":"Lernziel","difficulty":"easy","sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"short-answer","payload":{"expectedAnswer":"Wurzel","acceptedAnswers":["Wurzel","Wurzeln"],"normalization":["trim","case-insensitive"]}}
        issues,_=inspect([task])
        self.assertFalse(any("expectedAnswer fehlt" in x for x in issues))


    def test_single_word_answer_options_are_not_automatically_warned(self):
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Welche Stadt?","explanation":"Eine hinreichend ausführliche Erklärung der Antwortoption.","learningObjective":"Lernziel","difficulty":"easy","sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"single-choice","payload":{"options":[{"id":"a","text":"Berlin"},{"id":"b","text":"Bonn"},{"id":"c","text":"Hamburg"}],"correctOptionIds":["a"]}}
        _,warnings=inspect([task])
        self.assertFalse(any("Antwortoption" in x for x in warnings))

    def test_imperative_prompt_with_period_is_not_warned_for_missing_question_mark(self):
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Berechne 4 + 5.","explanation":"Eine hinreichend ausführliche Erklärung der Antwortoption.","learningObjective":"Lernziel","difficulty":"easy","sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"single-choice","payload":{"options":[{"id":"a","text":"9"},{"id":"b","text":"8"},{"id":"c","text":"10"}],"correctOptionIds":["a"]}}
        _,warnings=inspect([task])
        self.assertFalse(any("Satzzeichen" in x for x in warnings))

    def test_quoted_question_with_terminal_period_is_not_warned(self):
        task={"id":"x","categoryId":"c","topicId":"t","competenceId":"k","prompt":"Welches Wort? „Der flinke Fuchs.“","explanation":"Eine hinreichend ausführliche Erklärung der Antwortoption.","learningObjective":"Lernziel","difficulty":"easy","sources":[{"label":"Quelle","url":"https://example.org","publisher":"Test","checkedAt":"2026-12-04"}],"contentType":"single-choice","payload":{"options":[{"id":"a","text":"Fuchs"},{"id":"b","text":"flinke"},{"id":"c","text":"springt"}],"correctOptionIds":["a"]}}
        _,warnings=inspect([task])
        self.assertFalse(any("Satzzeichen" in x for x in warnings))

if __name__=="__main__": unittest.main()
