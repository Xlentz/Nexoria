import { useEffect, useMemo, useState } from 'react';
import { PageHeading } from '../shared';
import type { DifficultyLevel } from '../../storage/learning';
import { saveTaskResult } from '../../storage/learning';
import { orderThinkingTasks } from '../../engine/thinkingTaskOrder';

type Option = { id: string; text: string };
type TaskBase = {
  schemaVersion: string;
  id: string;
  contentVersion: number;
  locale: string;
  domain: 'thinking';
  categoryId: string;
  topicId: string;
  competenceId: string;
  title: string | null;
  prompt: string;
  explanation: string;
  difficulty: DifficultyLevel;
  ageRange: { min: number; max: number };
  learningObjective: string;
  hints: string[];
  status: 'draft' | 'reviewed' | 'published' | 'retired';
};
type SingleChoiceTask = TaskBase & {
  contentType: 'single-choice';
  payload: { options: Option[]; correctOptionIds: string[] };
};
type ShortAnswerTask = TaskBase & {
  contentType: 'short-answer';
  payload: { expectedAnswer: string; acceptedAnswers: string[]; normalization: string[] };
};
type ThinkingTask = SingleChoiceTask | ShortAnswerTask;

const THINKING_CATEGORIES = [
  { id: 'thinking.logic-reasoning', label: 'Logik & Schlussfolgern', description: 'Aussagen prüfen, Hinweise verknüpfen und zwingende Schlüsse ziehen.', path: 'content/logic/logic-reasoning/tasks.json' },
  { id: 'thinking.patterns-sequences', label: 'Muster & Reihen', description: 'Regeln in Zahlen, Buchstaben, Symbolen und Formen entdecken.', path: 'content/logic/patterns-sequences/tasks.json' },
  { id: 'thinking.spatial', label: 'Räumliches Denken', description: 'Formen drehen, Perspektiven wechseln und räumliche Beziehungen erkennen.', path: 'content/logic/spatial-thinking/tasks.json' },
  { id: 'thinking.strategy-planning', label: 'Strategie & Planung', description: 'Vorausdenken, Wege planen, Ressourcen einsetzen und Entscheidungen abwägen.', path: 'content/logic/strategy-planning/tasks.json' },
  { id: 'thinking.brain-teasers', label: 'Knobelaufgaben', description: 'Ungewöhnliche Probleme lösen, kombinieren und um die Ecke denken.', path: 'content/logic/brain-teasers/tasks.json' },
] as const;

function contentUrl(path: string) {
  const appBase = new URL(import.meta.env.BASE_URL, document.baseURI);
  return new URL(path, appBase).toString();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeAnswer(value: string, rules: string[]) {
  let answer = value;
  if (rules.includes('trim')) answer = answer.trim();
  if (rules.includes('collapse-whitespace')) answer = answer.replace(/\s+/g, ' ');
  if (rules.includes('case-insensitive')) answer = answer.toLocaleLowerCase('de-DE');
  return answer;
}

function difficultyLabel(value: DifficultyLevel) {
  return value === 'easy' ? 'Leicht' : value === 'medium' ? 'Mittel' : 'Schwer';
}

function shuffleArray<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }
  return shuffled;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function hasUniqueThinkingOptionIds(value: unknown): value is Option[] {
  if (!Array.isArray(value) || !value.every((option) => isRecord(option) &&
      isNonEmptyString(option.id) && isNonEmptyString(option.text))) return false;
  return new Set(value.map((option) => option.id)).size === value.length;
}

function isValidThinkingTask(item: unknown, categoryId: string): item is ThinkingTask {
  const testMode = new URLSearchParams(window.location.search).get('nexoriaTest') === '1';
  const isPublished = isRecord(item) && item.status === 'published';
  const isExplicitTestFixture = testMode && isRecord(item) && item.status === 'draft' &&
    typeof item.title === 'string' && item.title.startsWith('[TEST] ');
  if (!isRecord(item) || (!isPublished && !isExplicitTestFixture) || item.domain !== 'thinking' || item.categoryId !== categoryId) return false;
  if (!isNonEmptyString(item.schemaVersion) || !isNonEmptyString(item.id) ||
      !Number.isInteger(item.contentVersion) || Number(item.contentVersion) < 1 ||
      !isNonEmptyString(item.locale) || !isNonEmptyString(item.topicId) || !isNonEmptyString(item.competenceId) ||
      !isNonEmptyString(item.prompt) || !isNonEmptyString(item.explanation) || !isNonEmptyString(item.learningObjective) ||
      !['easy', 'medium', 'hard'].includes(String(item.difficulty)) ||
      !(item.title === null || typeof item.title === 'string') ||
      !Array.isArray(item.hints) || !item.hints.every((hint) => typeof hint === 'string') ||
      !Array.isArray(item.sources) || !item.sources.every((source) => isRecord(source) &&
        isNonEmptyString(source.label) && isNonEmptyString(source.url) &&
        /^https?:\/\//i.test(source.url) && isNonEmptyString(source.checkedAt)) ||
      !isRecord(item.ageRange) || !Number.isInteger(item.ageRange.min) || !Number.isInteger(item.ageRange.max) ||
      Number(item.ageRange.min) < 0 || Number(item.ageRange.min) > Number(item.ageRange.max) ||
      !isRecord(item.payload)) return false;
  if (item.contentType === 'single-choice') {
    const options = item.payload.options;
    const correctIds = item.payload.correctOptionIds;
    return hasUniqueThinkingOptionIds(options) && options.length >= 2 &&
      Array.isArray(correctIds) && correctIds.length === 1 &&
      correctIds.every((id) => typeof id === 'string' && options.some((option) => option.id === id));
  }
  if (item.contentType === 'short-answer') {
    return isNonEmptyString(item.payload.expectedAnswer) && Array.isArray(item.payload.acceptedAnswers) &&
      item.payload.acceptedAnswers.length > 0 && item.payload.acceptedAnswers.every(isNonEmptyString) &&
      Array.isArray(item.payload.normalization) && item.payload.normalization.every(isNonEmptyString);
  }
  return false;
}

export function ThinkingPage() {
  const [tasks, setTasks] = useState<ThinkingTask[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const selectedCategory = THINKING_CATEGORIES.find((category) => category.id === selectedCategoryId) ?? null;
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [started, setStarted] = useState(false);
  const [taskIndex, setTaskIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [shortAnswer, setShortAnswer] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  const [hintIndex, setHintIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [storageWarning, setStorageWarning] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!selectedCategory) {
      setTasks([]);
      setLoading(false);
      setLoadError('');
      return;
    }
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    fetch(contentUrl(selectedCategory.path), { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Denkaufgaben konnten nicht geladen werden (${response.status}).`);
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error('Die Denkaufgaben-Datei hat kein gültiges Listenformat.');
        // Only editorially released content is shown. Drafts, reviewed and retired rows
        // are intentionally ignored; one bad row must not invalidate the entire file.
        const valid = data.filter((item): item is ThinkingTask => isValidThinkingTask(item, selectedCategory.id));
        if (!cancelled) setTasks(orderThinkingTasks(valid));
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : 'Unbekannter Ladefehler.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [selectedCategory]);

  const task = tasks[taskIndex];
  const shuffledOptions = useMemo(() => {
    if (!task || task.contentType !== 'single-choice') return [];
    return shuffleArray(task.payload.options);
  }, [task]);

  function resetSession() {
    setStarted(false);
    setTaskIndex(0);
    setSelectedOption('');
    setShortAnswer('');
    setResult(null);
    setHintIndex(0);
    setScore(0);
    setFinished(false);
    setStorageWarning('');
  }

  async function checkAnswer() {
    if (!task || result !== null || saving) return;
    let correct = false;
    if (task.contentType === 'single-choice') {
      correct = task.payload.correctOptionIds.includes(selectedOption);
    } else {
      const normalized = normalizeAnswer(shortAnswer, task.payload.normalization);
      correct = task.payload.acceptedAnswers.some(
        (accepted) => normalizeAnswer(accepted, task.payload.normalization) === normalized
      );
    }
    setResult(correct);
    if (correct) setScore((current) => current + 1);
    setSaving(true);
    try {
      await saveTaskResult({
        id: `${task.id}:${new Date().toISOString()}`,
        taskId: task.id,
        categoryId: task.categoryId,
        competenceId: task.competenceId,
        topicId: task.topicId,
        difficulty: task.difficulty,
        outcome: correct ? (hintIndex > 0 ? 'correct_supported' : 'correct_independent') : 'incorrect',
        attemptCount: 1,
        hintCount: hintIndex,
        completedAt: new Date().toISOString(),
        modelVersion: 1,
      });
    } catch {
      setStorageWarning('Dein Ergebnis wurde ausgewertet, konnte aber nicht dauerhaft gespeichert werden.');
    } finally {
      setSaving(false);
    }
  }

  function nextTask() {
    if (taskIndex >= tasks.length - 1) {
      setFinished(true);
      return;
    }
    setTaskIndex((current) => current + 1);
    setSelectedOption('');
    setShortAnswer('');
    setResult(null);
    setHintIndex(0);
    setStorageWarning('');
  }

  const answerReady = task?.contentType === 'single-choice'
    ? selectedOption.length > 0
    : shortAnswer.trim().length > 0;

  return (
    <>
      <PageHeading page="denken" />
      {selectedCategory && <div className="pilot-topline">
        <span className="task-meta">DENKBEREICH · {selectedCategory.label.toLocaleUpperCase('de-DE')}</span>
        <span className="pilot-status">{tasks.length} {new URLSearchParams(window.location.search).get('nexoriaTest') === '1' ? 'TEST-/FREIGEGEBENE AUFGABEN' : 'FREIGEGEBENE AUFGABEN'}</span>
      </div>}

      {loading && <section className="pilot-panel" aria-live="polite">Denkaufgaben werden geladen …</section>}
      {!loading && loadError && (
        <section className="pilot-panel" role="alert">
          <strong>Die Denkwerkstatt ist derzeit nicht verfügbar.</strong>
          <p>{loadError}</p>
          <button className="secondary-action" type="button" onClick={() => setSelectedCategoryId(null)}>Zurück zu den Denkbereichen</button>
        </section>
      )}

      {!loading && !loadError && !started && !finished && !selectedCategory && (
        <section className="pilot-panel thinking-category-picker">
          <div className="eyebrow">DENKWERKSTATT</div>
          <h2>Wähle deinen Denkbereich</h2>
          <p>Trainiere unterschiedliche Denkfähigkeiten in fünf eigenständigen Bereichen.</p>
          <div className="thinking-category-grid">
            {THINKING_CATEGORIES.map((category) => (
              <button className="thinking-category-card" type="button" key={category.id} onClick={() => { setSelectedCategoryId(category.id); setTaskIndex(0); setScore(0); setFinished(false); setStarted(false); }}>
                <strong>{category.label}</strong><span>{category.description}</span><small>Bereich öffnen <span aria-hidden="true">→</span></small>
              </button>
            ))}
          </div>
        </section>
      )}

      {!loading && !loadError && !started && !finished && selectedCategory && (
        <section className="pilot-panel">
          <div className="eyebrow">DENKWERKSTATT</div>
          <h2>{selectedCategory.label}</h2>
          <p>{selectedCategory.description}</p>
          <div className="task-meta">{tasks.length} {new URLSearchParams(window.location.search).get('nexoriaTest') === '1' ? 'Test-/veröffentlichte Aufgaben' : 'veröffentlichte Aufgaben'}</div>
          {tasks.length === 0 ? (
            <p className="field-hint" role="status">Für diesen Denkbereich sind aktuell noch keine redaktionell freigegebenen Aufgaben veröffentlicht.</p>
          ) : (
            <>
              <p className="field-hint">Nach jeder Antwort erhältst du eine Erklärung. Hinweise helfen dir weiter und werden als unterstützte Lösung erfasst.</p>
              <button className="primary-action" type="button" onClick={() => setStarted(true)}>Denkbereich starten</button>
            </>
          )}
          <button className="secondary-action" type="button" onClick={() => setSelectedCategoryId(null)}>Zurück zu den Denkbereichen</button>
        </section>
      )}

      {started && task && !finished && (
        <section className="pilot-panel" aria-labelledby="thinking-task-title">
          <div className="pilot-progress-row">
            <div>
              <div className="eyebrow">{selectedCategory?.label.toLocaleUpperCase('de-DE')}</div>
              <h2 id="thinking-task-title">{task.title ?? 'Denkaufgabe'}</h2>
            </div>
            <span className="task-meta">{taskIndex + 1} / {tasks.length}</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={taskIndex + (result !== null ? 1 : 0)} aria-label="Fortschritt im Denkbereich">
            <span style={{ width: `${((taskIndex + (result !== null ? 1 : 0)) / tasks.length) * 100}%` }} />
          </div>
          <div className="task-meta">{difficultyLabel(task.difficulty)} <span>·</span> {task.learningObjective}</div>
          <p className="task-prompt">{task.prompt}</p>

          {task.contentType === 'single-choice' && (
            <div className="answer-options" role="group" aria-label="Antwortmöglichkeiten">
              {shuffledOptions.map((option, index) => (
                <button
                  className={`answer-option${selectedOption === option.id ? ' selected' : ''}${result !== null && task.payload.correctOptionIds.includes(option.id) ? ' correct-answer' : ''}`}
                  type="button"
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  disabled={result !== null}
                  aria-pressed={selectedOption === option.id}
                >
                  <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
                  <span>{option.text}</span>
                </button>
              ))}
            </div>
          )}

          {task.contentType === 'short-answer' && (
            <label className="task-input-label">
              <span className="field-hint">Deine Antwort</span>
              <input
                className="task-answer-input"
                type="text"
                value={shortAnswer}
                onChange={(event) => setShortAnswer(event.target.value)}
                placeholder="Deine Antwort …"
                maxLength={120}
                disabled={result !== null}
              />
            </label>
          )}

          {result === null && task.hints.length > 0 && (
            <div className="hint-area">
              <button className="secondary-action" type="button" onClick={() => setHintIndex((current) => Math.min(current + 1, task.hints.length))} disabled={hintIndex >= task.hints.length}>
                {hintIndex === 0 ? 'Hinweis anzeigen' : 'Nächsten Hinweis anzeigen'}
              </button>
              {hintIndex > 0 && <p>{task.hints[hintIndex - 1]}</p>}
            </div>
          )}

          {result === null && (
            <button className="primary-action" type="button" onClick={checkAnswer} disabled={!answerReady || saving}>
              Antwort prüfen
            </button>
          )}

          {result !== null && (
            <div className={`answer-feedback ${result ? 'is-correct' : 'is-incorrect'}`} aria-live="polite">
              <strong>{result ? 'Richtig gelöst.' : 'Noch nicht richtig.'}</strong>
              <p>{task.explanation}</p>
              {task.contentType === 'short-answer' && !result && <p>Gesuchte Lösung: <strong>{task.payload.expectedAnswer}</strong></p>}
              {storageWarning && <p role="status">{storageWarning}</p>}
              <button className="primary-action" type="button" onClick={nextTask} disabled={saving}>{taskIndex === tasks.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Aufgabe'}</button>
            </div>
          )}
        </section>
      )}

      {finished && (
        <section className="pilot-result">
          <div className="eyebrow">DENKBEREICH ABGESCHLOSSEN</div>
          <h2>Dein Denk-Ergebnis</h2>
          <p className="pilot-score">{score} <span>/ {tasks.length} richtig</span></p>
          <p>Du hast den Bereich {selectedCategory?.label} abgeschlossen. Entscheidend ist nicht nur das Ergebnis, sondern auch, wie du Hinweise nutzt und Regeln nachvollziehst.</p>
          {storageWarning && <p role="status">{storageWarning}</p>}
          <button className="primary-action" type="button" onClick={resetSession}>Noch einmal spielen</button>
          <button className="secondary-action" type="button" onClick={() => { resetSession(); setSelectedCategoryId(null); }}>Zurück zu den Denkbereichen</button>
        </section>
      )}
    </>
  );
}
