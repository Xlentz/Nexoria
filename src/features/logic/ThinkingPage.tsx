import { useEffect, useMemo, useState } from 'react';
import { PageHeading, useMoveFocus } from '../shared';
import type { DifficultyLevel } from '../../storage/learning';
import { saveTaskResult } from '../../storage/learning';
import { orderThinkingTasks } from '../../engine/thinkingTaskOrder';
import { isAcceptedAnswer } from '../../engine/answerMatching';
import { shuffleArray } from '../../engine/shuffle';
import { THINKING_CATEGORIES, loadPublishedThinkingTasks, type ThinkingTask } from './thinkingContent';
import { clearThinkingProgress, loadThinkingProgress, resumeIndex, saveThinkingProgress, type ThinkingProgress } from './thinkingProgress';

function difficultyLabel(value: DifficultyLevel) {
  return value === 'easy' ? 'Leicht' : value === 'medium' ? 'Mittel' : 'Schwer';
}

export function ThinkingPage() {
  const [tasks, setTasks] = useState<ThinkingTask[]>([]);
  // ?bereich=<id>#denken öffnet einen Denkbereich direkt (z. B. „Weitermachen“ auf der Startseite)
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(() => {
    const id = new URLSearchParams(window.location.search).get('bereich');
    return THINKING_CATEGORIES.some((category) => category.id === id) ? id : null;
  });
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
  const [checkCount, setCheckCount] = useState(0);
  const [savedProgress, setSavedProgress] = useState<ThinkingProgress | null>(null);
  const [progressByCategory, setProgressByCategory] = useState<Record<string, ThinkingProgress | null>>({});

  useEffect(() => {
    if (selectedCategoryId) return;
    setProgressByCategory(Object.fromEntries(THINKING_CATEGORIES.map((category) => [category.id, loadThinkingProgress(category.id)])));
  }, [selectedCategoryId]);

  useEffect(() => {
    setSavedProgress(selectedCategoryId ? loadThinkingProgress(selectedCategoryId) : null);
    // Gewählten Bereich in der Adresse halten, damit Neuladen im selben Bereich bleibt.
    const url = new URL(window.location.href);
    if (selectedCategoryId) url.searchParams.set('bereich', selectedCategoryId);
    else url.searchParams.delete('bereich');
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }, [selectedCategoryId]);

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
    loadPublishedThinkingTasks(selectedCategory)
      .then((valid) => {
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
    if (selectedCategoryId) setSavedProgress(loadThinkingProgress(selectedCategoryId));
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
      correct = isAcceptedAnswer(shortAnswer, task.payload.acceptedAnswers, task.payload.normalization);
    }
    setResult(correct);
    setCheckCount((count) => count + 1);
    const newScore = score + (correct ? 1 : 0);
    setScore(newScore);
    // Fortschritt sofort sichern: Wer die App jetzt schließt, macht mit der nächsten Aufgabe weiter.
    if (taskIndex >= tasks.length - 1) clearThinkingProgress(task.categoryId);
    else saveThinkingProgress(task.categoryId, { nextTaskId: tasks[taskIndex + 1].id, answered: taskIndex + 1, score: newScore, total: tasks.length });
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

  useMoveFocus('thinking-picker-title', !loading && !selectedCategory ? 'picker' : null);
  useMoveFocus('thinking-category-title', !loading && !loadError && selectedCategory && !started && !finished ? selectedCategory.id : null);
  useMoveFocus('thinking-task-title', started && task && !finished ? `${task.id}-${taskIndex}` : null);
  useMoveFocus('thinking-feedback', result !== null ? `check-${checkCount}` : null);
  useMoveFocus('thinking-result-title', finished ? 'finished' : null);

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

  function startRound(resume: boolean) {
    if (!selectedCategoryId) return;
    const progress = resume ? loadThinkingProgress(selectedCategoryId) : null;
    if (!resume) clearThinkingProgress(selectedCategoryId);
    const index = resumeIndex(progress, tasks.map((item) => item.id));
    setTaskIndex(index);
    setScore(progress ? Math.min(progress.score, index) : 0);
    setSelectedOption('');
    setShortAnswer('');
    setResult(null);
    setHintIndex(0);
    setFinished(false);
    setStorageWarning('');
    setStarted(true);
  }

  const resumeAt = savedProgress ? resumeIndex(savedProgress, tasks.map((item) => item.id)) : 0;

  const answerReady = task?.contentType === 'single-choice'
    ? selectedOption.length > 0
    : shortAnswer.trim().length > 0;

  return (
    <>
      <PageHeading page="denken" />
      {selectedCategory && <div className="pilot-topline">
        <span className="task-meta">DENKBEREICH · {selectedCategory.label.toLocaleUpperCase('de-DE')}</span>
        {started && !finished
          ? <button className="text-action" type="button" onClick={resetSession} disabled={saving}>Unterbrechen</button>
          : <span className="pilot-status">{tasks.length} FREIGEGEBENE AUFGABEN</span>}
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
          <h2 id="thinking-picker-title" tabIndex={-1}>Wähle deinen Denkbereich</h2>
          <p>Trainiere unterschiedliche Denkfähigkeiten in fünf eigenständigen Bereichen.</p>
          <div className="thinking-category-grid">
            {THINKING_CATEGORIES.map((category) => (
              <button className="thinking-category-card" type="button" key={category.id} onClick={() => { setSelectedCategoryId(category.id); setTaskIndex(0); setScore(0); setFinished(false); setStarted(false); }}>
                <strong>{category.label}</strong><span>{category.description}</span>
                {progressByCategory[category.id] && <span className="thinking-card-progress">Weiter bei Aufgabe {(progressByCategory[category.id]?.answered ?? 0) + 1} von {progressByCategory[category.id]?.total}</span>}
                <small>{progressByCategory[category.id] ? 'Weitermachen' : 'Bereich öffnen'} <span aria-hidden="true">→</span></small>
              </button>
            ))}
          </div>
        </section>
      )}

      {!loading && !loadError && !started && !finished && selectedCategory && (
        <section className="pilot-panel">
          <div className="eyebrow">DENKWERKSTATT</div>
          <h2 id="thinking-category-title" tabIndex={-1}>{selectedCategory.label}</h2>
          <p>{selectedCategory.description}</p>
          <div className="task-meta">{tasks.length} veröffentlichte Aufgaben</div>
          {tasks.length === 0 ? (
            <p className="field-hint" role="status">Für diesen Denkbereich sind aktuell noch keine redaktionell freigegebenen Aufgaben veröffentlicht.</p>
          ) : (
            <>
              <p className="field-hint">Nach jeder Antwort erhältst du eine Erklärung. Hinweise helfen dir weiter und werden als unterstützte Lösung erfasst. Dein Fortschritt wird gespeichert: Du kannst jederzeit unterbrechen und später weitermachen.</p>
              {savedProgress ? (
                <div className="thinking-resume">
                  <p className="thinking-resume-status" role="status">Du warst bei Aufgabe {resumeAt + 1} von {tasks.length} · {Math.min(savedProgress.score, resumeAt)} richtig bisher</p>
                  <button className="primary-action" type="button" onClick={() => startRound(true)}>Weitermachen bei Aufgabe {resumeAt + 1}</button>
                  <button className="secondary-action" type="button" onClick={() => startRound(false)}>Von vorne beginnen</button>
                </div>
              ) : (
                <button className="primary-action" type="button" onClick={() => startRound(false)}>Denkbereich starten</button>
              )}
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
              <h2 id="thinking-task-title" tabIndex={-1}>{task.title ?? 'Denkaufgabe'}</h2>
            </div>
            <span className="task-meta">{taskIndex + 1} / {tasks.length}</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={taskIndex + (result !== null ? 1 : 0)} aria-label="Fortschritt im Denkbereich">
            <span style={{ width: `${((taskIndex + (result !== null ? 1 : 0)) / tasks.length) * 100}%` }} />
          </div>
          <div className="task-meta">{difficultyLabel(task.difficulty)}</div>
          <p className="task-prompt">{task.prompt}</p>

          {task.contentType === 'single-choice' && (
            <div className="answer-options" role="group" aria-label="Antwortmöglichkeiten">
              {shuffledOptions.map((option, index) => (
                <button
                  className={`answer-option${selectedOption === option.id ? ' selected' : ''}${result !== null && task.payload.correctOptionIds.includes(option.id) ? ' correct-answer' : ''}${result === false && selectedOption === option.id && !task.payload.correctOptionIds.includes(option.id) ? ' wrong-answer' : ''}`}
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
            <label className="field-label task-input-label">Deine Antwort
              <input
                className="text-input task-answer-input"
                type="text"
                value={shortAnswer}
                onChange={(event) => setShortAnswer(event.target.value)}
                placeholder="Antwort eingeben …"
                maxLength={120}
                disabled={result !== null}
              />
            </label>
          )}

          {task.hints.length > 0 && (hintIndex > 0 || result === null) && (
            <div className="hint-area">
              {task.hints.slice(0, hintIndex).map((hint, index) => <p key={`${task.id}-hint-${index}`}><strong>Hinweis {index + 1}:</strong> {hint}</p>)}
              {result === null && hintIndex < task.hints.length && (
                <button className="secondary-action" type="button" onClick={() => setHintIndex((current) => Math.min(current + 1, task.hints.length))}>
                  {hintIndex === 0 ? 'Hinweis anzeigen' : 'Nächsten Hinweis anzeigen'}
                </button>
              )}
            </div>
          )}

          {result === null && (
            <button className="primary-action" type="button" onClick={checkAnswer} disabled={!answerReady || saving}>
              Antwort prüfen
            </button>
          )}

          {result !== null && (
            <div id="thinking-feedback" tabIndex={-1} className={`answer-feedback ${result ? 'is-correct' : 'is-incorrect'}`} role="status">
              <strong>{result ? 'Richtig gelöst.' : 'Noch nicht richtig.'}</strong>
              <p>{task.explanation}</p>
              {task.learningObjective && <p className="feedback-objective"><strong>Lernziel:</strong> {task.learningObjective}</p>}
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
          <h2 id="thinking-result-title" tabIndex={-1}>Dein Denk-Ergebnis</h2>
          <p className="pilot-score">{score} <span>/ {tasks.length} richtig</span></p>
          <p>Du hast den Bereich {selectedCategory?.label} abgeschlossen. Entscheidend ist nicht nur das Ergebnis, sondern auch, wie du Hinweise nutzt und Regeln nachvollziehst.</p>
          {storageWarning && <p role="status">{storageWarning}</p>}
          <button className="primary-action" type="button" onClick={() => { resetSession(); setSavedProgress(null); }}>Noch einmal spielen</button>
          <button className="secondary-action" type="button" onClick={() => { resetSession(); setSelectedCategoryId(null); }}>Zurück zu den Denkbereichen</button>
        </section>
      )}
    </>
  );
}
