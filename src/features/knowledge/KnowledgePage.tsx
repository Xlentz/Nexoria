import { useEffect, useMemo, useRef, useState } from 'react';
import { EmptyPanel, PageHeading, useMoveFocus } from '../shared';
import type { UserProfile } from '../../types';
import { KNOWLEDGE_WORLDS, loadPublishedWorldTasks, loadWorldSummaries, type ContentTask, type Difficulty, type KnowledgeWorld, type MatchingPayload, type Option, type OrderingPayload, type ShortAnswerPayload, type SingleChoicePayload } from './knowledgeContent';
import { getAllTaskResults, getAllTaskResultsByTopic, getLatestResultPerTask, saveTaskResult, type StoredTaskResult } from '../../storage/learning';
import { orderTasksByTopicPreference } from '../../engine/difficultyPreference';
import { prioritizeLearningTasks } from '../../engine/taskSelection';
import { isAcceptedAnswer } from '../../engine/answerMatching';
import { shuffleArray, shuffleAwayFromSolution } from '../../engine/shuffle';

function correctAnswerText(task: ContentTask): string {
  if (task.contentType === 'single-choice') {
    return task.payload.options.filter((option) => task.payload.correctOptionIds.includes(option.id)).map((option) => option.text).join(', ');
  }
  if (task.contentType === 'short-answer') return task.payload.expectedAnswer;
  if (task.contentType === 'ordering') {
    const byId = new Map(task.payload.items.map((item) => [item.id, item.text]));
    return task.payload.correctOrderIds.map((id) => byId.get(id) ?? id).join(' → ');
  }
  const left = new Map(task.payload.leftItems.map((item) => [item.id, item.text]));
  const right = new Map(task.payload.rightItems.map((item) => [item.id, item.text]));
  return task.payload.correctPairs.map((pair) => `${left.get(pair.leftId) ?? pair.leftId} → ${right.get(pair.rightId) ?? pair.rightId}`).join('; ');
}

function shuffleMove<T>(items: T[], from: number, to: number) {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

function difficultyLabel(value: Difficulty) {
  return value === 'easy' ? 'Leicht' : value === 'medium' ? 'Mittel' : 'Schwer';
}


export function KnowledgePage({ profile }: { profile: UserProfile }) {
  const [learningMode, setLearningMode] = useState(() => { const params = new URLSearchParams(window.location.search); return params.has('world') || params.get('repeat') === 'wrong'; });
  const [selectedWorld, setSelectedWorld] = useState<KnowledgeWorld>(() => KNOWLEDGE_WORLDS.find((world) => world.key === new URLSearchParams(window.location.search).get('world')) ?? KNOWLEDGE_WORLDS[0]);
  const [retryMode, setRetryMode] = useState(() => new URLSearchParams(window.location.search).get('repeat') === 'wrong');
  const [retryOrigins, setRetryOrigins] = useState<Record<string, string>>({});
  const [tasks, setTasks] = useState<ContentTask[]>([]);
  const [catalogStats, setCatalogStats] = useState<Record<string, { count: number; types: number; difficulties: number }>>({});
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [taskIndex, setTaskIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [shortAnswer, setShortAnswer] = useState('');
  const [ordering, setOrdering] = useState<Option[]>([]);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const draggingIndexRef = useRef<number | null>(null);
  const [singleChoiceOptions, setSingleChoiceOptions] = useState<Option[]>([]);
  const [matchingOptions, setMatchingOptions] = useState<Option[]>([]);
  const [matching, setMatching] = useState<Record<string, string>>({});
  const [result, setResult] = useState<boolean | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [learningStorageWarning, setLearningStorageWarning] = useState('');
  const [storageUnavailableNotice, setStorageUnavailableNotice] = useState('');
  const [savingResult, setSavingResult] = useState(false);
  const [selectionNotice, setSelectionNotice] = useState('');

  // Karten-Metadaten: aus dem kleinen Build-Katalog, ohne Katalog aus den Inhaltsdateien.
  useEffect(() => {
    let cancelled = false;
    loadWorldSummaries().then((summaries) => { if (!cancelled) setCatalogStats(summaries); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!learningMode) return;
    let cancelled = false;
    const isRetry = new URLSearchParams(window.location.search).get('repeat') === 'wrong';
    const worldsToLoad = isRetry ? KNOWLEDGE_WORLDS : [selectedWorld];
    // Reset synchronously when a new load starts. A superseded load must never
    // touch the state again (see the cancelled checks below).
    setLoading(true);
    setLoadError('');
    setSelectionNotice('');
    setStorageUnavailableNotice('');
    setTaskIndex(0); setScore(0); setFinished(false); setTasks([]);

    async function load() {
      const worldData = await Promise.all(worldsToLoad.map(async (world) => {
        try {
          return await loadPublishedWorldTasks(world);
        } catch (error) {
          if (worldsToLoad.length === 1) throw error;
          return [] as ContentTask[];
        }
      }));
      if (cancelled) return;
      const valid = worldData.flat();

      if (isRetry) {
        if (valid.length === 0) {
          setLoadError('Es sind derzeit keine veröffentlichten Wissensaufgaben für eine Wiederholung verfügbar.');
          return;
        }
        let allResults: StoredTaskResult[];
        try {
          allResults = await getAllTaskResults();
        } catch {
          if (!cancelled) setLoadError('Der lokale Lernspeicher ist nicht verfügbar. Ohne gespeicherte Ergebnisse kann keine Wiederholung zusammengestellt werden.');
          return;
        }
        if (cancelled) return;
        const openFailures = getLatestResultPerTask(allResults).filter((item) => item.outcome === 'incorrect');
        const taskById = new Map(valid.map((item) => [item.id, item]));
        const retryTasks = openFailures.map((failure) => taskById.get(failure.taskId)).filter((item): item is ContentTask => Boolean(item));
        const originMap: Record<string, string> = {};
        for (const failure of openFailures) {
          if (taskById.has(failure.taskId)) originMap[failure.taskId] = failure.id;
        }
        setRetryMode(true);
        setRetryOrigins(originMap);
        setTasks(shuffleArray(retryTasks));
        if (retryTasks.length === 0) setLoadError('Es gibt aktuell keine offenen falsch beantworteten, veröffentlichten Aufgaben.');
        return;
      }

      setRetryMode(false);
      setRetryOrigins({});
      if (valid.length === 0) {
        setSelectionNotice('Für diese Wissenswelt sind aktuell noch keine redaktionell freigegebenen Aufgaben veröffentlicht.');
        return;
      }
      // The learning history only prioritizes tasks. If IndexedDB is unavailable
      // (private mode, blocked by another tab, disabled storage), the world still
      // starts with the full published pool in preference order.
      let allResults: StoredTaskResult[] = [];
      try {
        const topics = [...new Set(valid.map((item) => item.topicId))];
        allResults = (await Promise.all(topics.map((topicId) => getAllTaskResultsByTopic(topicId)))).flat();
      } catch {
        if (!cancelled) setStorageUnavailableNotice('Der lokale Lernspeicher ist nicht verfügbar. Die Aufgaben werden ohne Lernpriorisierung angezeigt; Ergebnisse können nicht gespeichert werden.');
      }
      if (cancelled) return;
      const preferredPool = orderTasksByTopicPreference(valid, profile.difficultyPreference);
      setTasks(prioritizeLearningTasks(preferredPool, allResults, getLatestResultPerTask));
    }

    load()
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : 'Unbekannter Ladefehler.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [learningMode, profile.difficultyPreference, selectedWorld]);

  function finishOrderingDrag() {
    draggingIndexRef.current = null;
    setDraggingIndex(null);
  }

  useEffect(() => {
    window.addEventListener('pointerup', finishOrderingDrag);
    window.addEventListener('pointercancel', finishOrderingDrag);
    return () => {
      window.removeEventListener('pointerup', finishOrderingDrag);
      window.removeEventListener('pointercancel', finishOrderingDrag);
    };
  }, []);

  const [checkCount, setCheckCount] = useState(0);
  const task = tasks[taskIndex];
  const currentPayload = task?.payload;
  const orderedItems = useMemo(() => {
    if (task?.contentType !== 'ordering') return [];
    return (task.payload as OrderingPayload).items;
  }, [task]);

  useEffect(() => {
    // Ordering tasks never start in the solved order (would be solvable without thinking).
    if (task?.contentType === 'ordering') setOrdering(shuffleAwayFromSolution(orderedItems, (task.payload as OrderingPayload).correctOrderIds));
    else setOrdering([]);
    draggingIndexRef.current = null;
    setDraggingIndex(null);
    if (task?.contentType === 'single-choice') setSingleChoiceOptions(shuffleArray((task.payload as SingleChoicePayload).options));
    else setSingleChoiceOptions([]);
    if (task?.contentType === 'matching') setMatchingOptions(shuffleArray((task.payload as MatchingPayload).rightItems));
    else setMatchingOptions([]);
    setSelectedOption('');
    setShortAnswer('');
    setMatching({});
    setResult(null);
    setHintLevel(0);
    setLearningStorageWarning('');
  }, [task, orderedItems]);

  useMoveFocus('pilot-task-title', learningMode && task && !finished ? `${task.id}-${taskIndex}` : null);
  useMoveFocus('knowledge-feedback', result !== null ? `check-${checkCount}` : null);
  useMoveFocus('knowledge-result-title', learningMode && finished ? 'finished' : null);

  async function checkAnswer() {
    if (!task || !currentPayload || result !== null) return;
    let correct = false;
    if (task.contentType === 'single-choice') {
      const payload = currentPayload as SingleChoicePayload;
      correct = payload.correctOptionIds.includes(selectedOption);
    } else if (task.contentType === 'short-answer') {
      const payload = currentPayload as ShortAnswerPayload;
      correct = isAcceptedAnswer(shortAnswer, payload.acceptedAnswers, payload.normalization);
    } else if (task.contentType === 'ordering') {
      const payload = currentPayload as OrderingPayload;
      correct = ordering.length === payload.correctOrderIds.length && ordering.every((item, index) => item.id === payload.correctOrderIds[index]);
    } else if (task.contentType === 'matching') {
      const payload = currentPayload as MatchingPayload;
      correct = payload.correctPairs.length === payload.leftItems.length && payload.correctPairs.every((pair) => matching[pair.leftId] === pair.rightId);
    }
    setResult(correct);
    setCheckCount((count) => count + 1);
    if (correct) setScore((value) => value + 1);
    setSavingResult(true);
    try {
      const completedAt = new Date().toISOString();
      await saveTaskResult({
        id: `${task.id}:${completedAt}`, taskId: task.id, categoryId: task.categoryId, competenceId: task.competenceId, topicId: task.topicId,
        difficulty: task.difficulty, outcome: correct ? (hintLevel > 0 ? 'correct_supported' : 'correct_independent') : 'incorrect',
        attemptCount: 1, hintCount: hintLevel, completedAt, modelVersion: 1,
        ...(retryMode && retryOrigins[task.id] ? { retryOfResultId: retryOrigins[task.id] } : {}),
      });

    } catch {
      setLearningStorageWarning('Dein Ergebnis wurde angezeigt, konnte aber nicht dauerhaft gespeichert werden.');
    } finally {
      setSavingResult(false);
    }
  }

  function nextTask() {
    if (taskIndex >= tasks.length - 1) { setFinished(true); return; }
    setTaskIndex((current) => current + 1);
    setSelectionNotice('');
  }

function exitLearningMode() {
    window.history.pushState(null, '', `${window.location.pathname}#wissen`);
    setLearningMode(false);
    setLearningStorageWarning('');
    setStorageUnavailableNotice('');
    setSelectionNotice('');
    setTaskIndex(0);
    setScore(0);
    setFinished(false);
    setTasks([]);
    setRetryMode(false);
    setRetryOrigins({});
  }

  if (learningMode) {
    return (
      <>
        <PageHeading page="wissen" />
        <div className="pilot-topline">
          <span className="pilot-status">{retryMode ? "GEZIELTE WIEDERHOLUNG" : selectedWorld.label.toLocaleUpperCase('de-DE')}</span>
          <button className="text-action" onClick={exitLearningMode}>Zurück zu den Wissenswelten</button>
        </div>
        {loading && <section className="panel pilot-panel"><p>Die Aufgaben werden geladen …</p></section>}
        {loadError && <section className="panel pilot-panel" role="alert"><h2>Inhalt konnte nicht geladen werden</h2><p>{loadError}</p><button className="secondary-action" onClick={() => window.location.reload()}>Erneut versuchen</button></section>}
        {storageUnavailableNotice && <p className="field-hint" role="status">{storageUnavailableNotice}</p>}
        {learningStorageWarning && !storageUnavailableNotice && <p className="field-hint" role="status">{learningStorageWarning}</p>}
        {!loading && !loadError && tasks.length === 0 && !finished && <section className="panel pilot-panel" role="status"><h2>Noch keine Aufgaben veröffentlicht</h2><p>{selectionNotice || 'Für diesen Bereich stehen aktuell keine redaktionell freigegebenen Aufgaben bereit.'}</p><button className="secondary-action" onClick={exitLearningMode}>Zurück zu den Wissenswelten</button></section>}
        {!loading && !loadError && tasks.length > 0 && !finished && task && (
          <section className="pilot-panel" aria-labelledby="pilot-task-title">
            <div className="pilot-progress-row">
              <div><span className="card-overline">{(KNOWLEDGE_WORLDS.find((world) => world.categoryId === task.categoryId)?.label ?? selectedWorld.label).toLocaleUpperCase('de-DE')}</span><h2 id="pilot-task-title" tabIndex={-1}>Aufgabe {taskIndex + 1} von {tasks.length}</h2></div>
              <span className="difficulty-pill">{difficultyLabel(task.difficulty)}</span>
            </div>
            <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={taskIndex + 1} aria-label="Fortschritt in der Wissenswelt"><span style={{ width: `${((taskIndex + 1) / tasks.length) * 100}%` }} /></div>
            <p className="selection-context" role="status">Deine Schwierigkeitspräferenz: {profile.difficultyPreference === 'easy' ? 'Leicht' : profile.difficultyPreference === 'hard' ? 'Schwer' : 'Mittel'} <span>·</span> Diese Aufgabe: {difficultyLabel(task.difficulty)}</p>
            <h3 className="task-prompt">{task.prompt}</h3>

            {task.contentType === 'single-choice' && (
              <div className="answer-options" aria-label="Antwortmöglichkeiten">
                {singleChoiceOptions.map((option, position) => (
                  <button key={option.id} className={`answer-option${selectedOption === option.id ? ' selected' : ''}${result !== null && (task.payload as SingleChoicePayload).correctOptionIds.includes(option.id) ? ' correct-answer' : ''}${result === false && selectedOption === option.id && !(task.payload as SingleChoicePayload).correctOptionIds.includes(option.id) ? ' wrong-answer' : ''}`} onClick={() => result === null && setSelectedOption(option.id)} disabled={result !== null} aria-pressed={selectedOption === option.id}>
                    <span className="answer-letter">{String.fromCharCode(65 + position)}</span><span>{option.text}</span>
                  </button>
                ))}
              </div>
            )}

            {task.contentType === 'short-answer' && (
              <label className="field-label task-input-label">Deine Antwort
                <input className="text-input task-answer-input" value={shortAnswer} onChange={(event) => setShortAnswer(event.target.value)} disabled={result !== null} placeholder="Antwort eingeben …" />
              </label>
            )}

            {task.contentType === 'ordering' && (
              <div className="ordering-list"><p className="field-hint">Halte ein Element gedrückt und ziehe es an die gewünschte Position. Alternativ kannst du die Pfeiltasten verwenden.</p>
                {ordering.map((item, index) => (
                  <div className={`ordering-item${draggingIndex === index ? ' is-dragging' : ''}`} key={item.id}
                    data-order-index={index}
                    role="group" aria-label={`Position ${index + 1}: ${item.text}`}>
                    <span className="ordering-number">{index + 1}</span><span className="ordering-text">{item.text}</span>
                    <span className="ordering-grip" aria-label="Zum Verschieben festhalten" role="button" tabIndex={result === null ? 0 : -1}
                      onPointerDown={(event) => {
                        if (result !== null) return;
                        event.preventDefault();
                        draggingIndexRef.current = index;
                        setDraggingIndex(index);
                        event.currentTarget.setPointerCapture(event.pointerId);
                      }}
                      onPointerMove={(event) => {
                        const from = draggingIndexRef.current;
                        if (result !== null || from === null) return;
                        const target = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('[data-order-index]');
                        if (!target) return;
                        const to = Number(target.dataset.orderIndex);
                        if (!Number.isInteger(to) || to < 0 || to >= ordering.length || to === from) return;
                        setOrdering((items) => shuffleMove(items, from, to));
                        draggingIndexRef.current = to;
                        setDraggingIndex(to);
                      }}
                      onPointerUp={finishOrderingDrag}
                      onPointerCancel={finishOrderingDrag}
                      onKeyDown={(event) => {
                        if (result !== null) return;
                        if (event.key === 'ArrowUp' && index > 0) { event.preventDefault(); setOrdering((items) => shuffleMove(items, index, index - 1)); }
                        if (event.key === 'ArrowDown' && index < ordering.length - 1) { event.preventDefault(); setOrdering((items) => shuffleMove(items, index, index + 1)); }
                      }}>⠿</span>
                    <div className="ordering-controls"><button aria-label={`${item.text} nach oben`} disabled={result !== null || index === 0} onClick={() => setOrdering((items) => shuffleMove(items, index, index - 1))}>↑</button><button aria-label={`${item.text} nach unten`} disabled={result !== null || index === ordering.length - 1} onClick={() => setOrdering((items) => shuffleMove(items, index, index + 1))}>↓</button></div>
                  </div>
                ))}
              </div>
            )}

            {task.contentType === 'matching' && (
              <div className="matching-list"><p className="field-hint">Ordne jedem Begriff die passende Beschreibung zu.</p>
                {(task.payload as MatchingPayload).leftItems.map((left) => (
                  <label className="matching-row" key={left.id}><span>{left.text}</span>
                    <select className="matching-select" value={matching[left.id] ?? ''} disabled={result !== null} onChange={(event) => setMatching((value) => ({ ...value, [left.id]: event.target.value }))}>
                      <option value="">Bitte auswählen …</option>
                      {matchingOptions.map((right) => <option key={right.id} value={right.id}>{right.text}</option>)}
                    </select>
                  </label>
                ))}
              </div>
            )}

            {task.hints.length > 0 && <div className="hint-area">
              {hintLevel > 0 && task.hints.slice(0, hintLevel).map((hint, index) => <p key={`${task.id}-hint-${index}`}><strong>Hinweis {index + 1}:</strong> {hint}</p>)}
              {hintLevel < task.hints.length && <button className="text-action" onClick={() => setHintLevel((current) => Math.min(current + 1, task.hints.length))}>Hinweis {hintLevel + 1} anzeigen</button>}
            </div>}

            {result === null ? (
              <button className="primary-action" onClick={checkAnswer} disabled={
                task.contentType === 'single-choice' ? !selectedOption :
                task.contentType === 'short-answer' ? !shortAnswer.trim() :
                task.contentType === 'matching' ? (task.payload as MatchingPayload).leftItems.some((item) => !matching[item.id]) : false
              }>Antwort prüfen</button>
            ) : (
              <div id="knowledge-feedback" tabIndex={-1} className={`answer-feedback ${result ? 'is-correct' : 'is-incorrect'}`} role="status">
                <strong>{result ? 'Richtig beantwortet.' : 'Noch nicht richtig.'}</strong>
                <button className="primary-action feedback-next-action" onClick={nextTask} disabled={savingResult}>{savingResult ? 'Ergebnis wird gespeichert …' : taskIndex === tasks.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Aufgabe'}</button>
                {!result && task.contentType !== 'single-choice' && <p className="correct-answer-details"><strong>Gesuchte Lösung:</strong> {correctAnswerText(task)}</p>}
                <p>{task.explanation}</p>
                {task.learningObjective && <p className="feedback-objective"><strong>Lernziel:</strong> {task.learningObjective}</p>}
                {task.sources.length > 0 && <>
                  <p className="source-disclaimer">Externe Quellen öffnen Websites außerhalb von Nexoria.</p>
                  <div className="source-list">{task.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">Quelle: {source.label}{source.publisher ? ` · ${source.publisher}` : ''}</a>)}</div>
                </>}
              </div>
            )}
          </section>
        )}
        {!loading && !loadError && finished && (
          <section className="panel pilot-result"><div className="card-overline">{retryMode ? "WIEDERHOLUNG ABGESCHLOSSEN" : "WISSENSWELT ABGESCHLOSSEN"}</div><h2 id="knowledge-result-title" tabIndex={-1}>{retryMode ? "Dein Wiederholungsergebnis" : "Dein Ergebnis"}</h2><p className="pilot-score">{score} <span>von {tasks.length}</span></p><p>Richtige Antworten in dieser Sitzung. Ursprüngliche Ergebnisse bleiben erhalten; Wiederholungen werden separat gespeichert.</p>{selectionNotice && <p className="field-hint" role="status">{selectionNotice}</p>}<button className="primary-action" onClick={() => { setTasks((items) => shuffleArray(items)); setTaskIndex(0); setScore(0); setFinished(false); }}>{retryMode ? 'Wiederholung erneut starten' : 'Noch einmal starten'}</button></section>
        )}
      </>
    );
  }

  return (
    <>
      <PageHeading page="wissen" />
      {KNOWLEDGE_WORLDS.map((world) => {
        const stats = catalogStats[world.key];
        return (
          <section className="knowledge-world-card" key={world.key}>
            <div className="knowledge-world-symbol" aria-hidden="true">{world.icon}</div>
            <div className="knowledge-world-copy"><span className="card-overline">WISSENSWELT</span><h2>{world.label}</h2><p>{world.description}</p><div className="knowledge-world-meta"><span>{stats ? `${stats.count} freigegebene Aufgaben` : "Freigabestand wird geladen …"}</span><span>{stats ? `${stats.types} Aufgabentypen` : "Aufgabentypen …"}</span><span>{stats ? `${stats.difficulties} Schwierigkeitsstufen` : "Schwierigkeitsstufen …"}</span></div></div>
            <button className="primary-action knowledge-open" type="button" disabled={!stats || stats.count === 0} onClick={() => {
              setSelectedWorld(world);
              const params = new URLSearchParams();
              params.set('world', world.key);
              window.history.pushState(null, '', `${window.location.pathname}?${params.toString()}#wissen`);
              setLearningMode(true);
            }}>{stats?.count ? 'Aufgaben öffnen' : 'Noch keine freigegebenen Aufgaben'}<span className="visually-hidden">: {world.label}</span></button>
          </section>
        );
      })}
      <div className="knowledge-note"><strong>Hinweis zur Qualitätssicherung</strong><p>In Nexoria erscheinen ausschließlich redaktionell veröffentlichte und technisch validierte Aufgaben. Entwürfe und geprüfte, aber noch nicht veröffentlichte Inhalte bleiben unsichtbar.</p></div>
      <EmptyPanel icon="layers" title="Weitere Themen folgen" text="Die sieben Wissenswelten sind als Struktur vorbereitet. Weitere freigegebene Inhalte werden ergänzt, sobald sie redaktionell veröffentlicht sind." />
    </>
  );
}
