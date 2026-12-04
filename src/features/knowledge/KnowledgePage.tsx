import { useEffect, useMemo, useRef, useState } from 'react';
import { EmptyPanel, PageHeading } from '../shared';
import type { UserProfile } from '../../types';
import { getAllTaskResults, getAllTaskResultsByTopic, getLatestResultPerTask, saveTaskResult, getTopicPerformance, saveTopicPerformance, type DifficultyLevel } from '../../storage/learning';
import { decideAdaptiveDifficulty, orderTasksByTopicPreference, PERFORMANCE_MODEL_VERSION } from '../../engine/adaptiveDifficulty';
import { prioritizeLearningTasks } from '../../engine/taskSelection';
import { filterTasksByAge } from '../../engine/ageFilter';

type KnowledgeWorld = { key: 'nature' | 'math' | 'history-world'; categoryId: string; label: string; path: string; icon: string; description: string };
const KNOWLEDGE_WORLDS: KnowledgeWorld[] = [
  { key: 'nature', categoryId: 'knowledge.nature-environment', label: 'Natur & Umwelt', path: 'content/knowledge/natur-umwelt/tasks.json', icon: '🌿', description: 'Entdecke Zusammenhänge in Natur, Klima und Umwelt.' },
  { key: 'math', categoryId: 'knowledge.numbers-mathematics', label: 'Zahlen & Mathematik', path: 'content/knowledge/zahlen-mathematik/tasks.json', icon: '🔢', description: 'Trainiere Rechnen, Größen, Geometrie, Algebra sowie Daten und Zufall.' },
  { key: 'history-world', categoryId: 'knowledge.history-world', label: 'Geschichte & Welt', path: 'content/knowledge/geschichte-welt/tasks.json', icon: '🏛️', description: 'Entdecke historische Epochen, Kulturen und wichtige Entwicklungen der Weltgeschichte.' },
];
function getContentUrl(path: string) {
  // Resolve against the deployed app base (e.g. /Nexoria/), not the current query/hash URL.
  const appBase = new URL(import.meta.env.BASE_URL, document.baseURI);
  return new URL(path, appBase).toString();
}

type Difficulty = DifficultyLevel;
type Option = { id: string; text: string };
type Source = { label: string; url: string; publisher?: string | null; checkedAt: string };
type SingleChoicePayload = { options: Option[]; correctOptionIds: string[] };
type ShortAnswerPayload = { expectedAnswer: string; acceptedAnswers: string[]; normalization: string[] };
type OrderingPayload = { items: Option[]; correctOrderIds: string[] };
type MatchingPayload = { leftItems: Option[]; rightItems: Option[]; correctPairs: { leftId: string; rightId: string }[] };
type TaskPayload = SingleChoicePayload | ShortAnswerPayload | OrderingPayload | MatchingPayload;
type ContentTask = {
  schemaVersion: string;
  id: string;
  contentVersion: number;
  locale: string;
  domain: 'knowledge';
  categoryId: string;
  topicId: string;
  competenceId: string;
  contentType: 'single-choice' | 'short-answer' | 'ordering' | 'matching';
  title: string | null;
  prompt: string;
  explanation: string;
  difficulty: Difficulty;
  ageRange: { min: number; max?: number };
  learningObjective: string;
  hints: string[];
  sources: Source[];
  status: 'draft' | 'reviewed' | 'published' | 'retired';
  payload: TaskPayload;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeAnswer(value: string, rules: string[]) {
  let normalized = value;
  if (rules.includes('trim')) normalized = normalized.trim();
  if (rules.includes('collapse-whitespace')) normalized = normalized.replace(/\s+/g, ' ');
  if (rules.includes('case-insensitive')) normalized = normalized.toLocaleLowerCase('de-DE');
  return normalized;
}

function shuffleArray<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }
  return shuffled;
}

function shuffleMove<T>(items: T[], from: number, to: number) {
  const next = [...items];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

function difficultyLabel(value: Difficulty) {
  return value === 'easy' ? 'Einfach' : value === 'medium' ? 'Mittel' : 'Anspruchsvoll';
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
  const [showHint, setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [adaptiveLevels, setAdaptiveLevels] = useState<Record<string, DifficultyLevel>>({});
  const [learningStorageWarning, setLearningStorageWarning] = useState('');
  const [savingResult, setSavingResult] = useState(false);
  const [selectionNotice, setSelectionNotice] = useState('');

  // Karten-Metadaten beider integrierter Wissenswelten werden aus ihren Content-Dateien gelesen.
  useEffect(() => {
    let cancelled = false;
    Promise.all(KNOWLEDGE_WORLDS.map(async (world) => {
      try {
        const response = await fetch(getContentUrl(world.path), { cache: 'no-store' });
        if (!response.ok) throw new Error(`Inhaltsdatei konnte nicht geladen werden (${response.status}).`);
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error('Ungültiges Aufgabenformat.');
        const valid = data.filter((item): item is ContentTask =>
          isRecord(item) && item.domain === 'knowledge' && item.categoryId === world.categoryId &&
          typeof item.topicId === 'string' && typeof item.competenceId === 'string' &&
          ['single-choice', 'short-answer', 'ordering', 'matching'].includes(String(item.contentType)) &&
          isRecord(item.payload) && typeof item.prompt === 'string'
        );
        return [world.key, { count: valid.length, types: new Set(valid.map((item) => item.contentType)).size, difficulties: new Set(valid.map((item) => item.difficulty)).size }] as const;
      } catch {
        return [world.key, { count: 0, types: 0, difficulties: 0 }] as const;
      }
    })).then((entries) => { if (!cancelled) setCatalogStats(Object.fromEntries(entries)); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!learningMode) return;
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    const worldsToLoad = new URLSearchParams(window.location.search).get('repeat') === 'wrong'
      ? KNOWLEDGE_WORLDS
      : [selectedWorld];
    Promise.all(worldsToLoad.map(async (world) => {
      const response = await fetch(getContentUrl(world.path), { cache: 'no-store' });
      if (!response.ok) throw new Error(`Inhaltsdatei für ${world.label} konnte nicht geladen werden (${response.status}).`);
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error(`Die Inhaltsdatei für ${world.label} hat kein gültiges Listenformat.`);
      const validForWorld = data.filter((item): item is ContentTask =>
        isRecord(item) && item.domain === 'knowledge' && item.categoryId === world.categoryId &&
        typeof item.topicId === 'string' && typeof item.competenceId === 'string' && ['draft', 'reviewed', 'published'].includes(String(item.status)) &&
        ['single-choice', 'short-answer', 'ordering', 'matching'].includes(String(item.contentType)) &&
        isRecord(item.payload) && typeof item.prompt === 'string' && typeof item.explanation === 'string'
      );
      if (validForWorld.length !== data.length || validForWorld.length === 0) {
        throw new Error(`Die Inhaltsdatei für ${world.label} enthält ungültige oder nicht unterstützte Aufgaben.`);
      }
      return validForWorld;
    })).then(async (worldData) => {
        const allValid = worldData.flat();
        const valid = filterTasksByAge(allValid, profile.age);
        if (valid.length === 0) {
          if (!cancelled) setLoadError(profile.age === null
            ? 'Für diese Auswahl sind aktuell keine Aufgaben verfügbar.'
            : `Für das Alter ${profile.age} sind in dieser Wissenswelt aktuell keine passenden Aufgaben vorhanden.`);
          return;
        }
        const topics = [...new Set(valid.map((item) => item.topicId))];
        const levels: Record<string, DifficultyLevel> = {};
        try {
          await Promise.all(topics.map(async (topicId) => {
            const performance = await getTopicPerformance(topicId);
            levels[topicId] = performance?.currentDifficulty ?? 'easy';
          }));
        } catch {
          topics.forEach((topicId) => { levels[topicId] = 'easy'; });
          if (!cancelled) setLearningStorageWarning('Lernhistorie ist in diesem Browser nicht verfügbar. Die Aufgaben werden ohne dauerhafte Anpassung ausgewählt.');
        }
        const topicResults = await Promise.all(topics.map(async (topicId) => getAllTaskResultsByTopic(topicId)));
        const allResults = topicResults.flat();
        if (!cancelled) {
          setTaskIndex(0); setScore(0); setFinished(false); setAdaptiveLevels(levels);
          if (new URLSearchParams(window.location.search).get('repeat') === 'wrong') {
            // Wiederholung ist global: Fehler aus jeder Wissenswelt berücksichtigen.
            const allResults = await getAllTaskResults();
            const openFailures = getLatestResultPerTask(allResults).filter((item) => item.outcome === 'incorrect');
            const taskById = new Map(valid.map((item) => [item.id, item]));
            const retryTasks = openFailures.map((failure) => taskById.get(failure.taskId)).filter((item): item is ContentTask => Boolean(item));
            const originMap: Record<string, string> = {};
            for (const failure of openFailures) {
              if (taskById.has(failure.taskId)) originMap[failure.taskId] = failure.id;
            }
            if (!cancelled) {
              setRetryMode(true);
              setRetryOrigins(originMap);
              setTasks(shuffleArray(retryTasks));
              if (retryTasks.length === 0) setLoadError('Es gibt aktuell keine offenen falsch beantworteten Aufgaben in den verfügbaren Wissenswelten.');
            }
          } else if (!cancelled) {
            setRetryMode(false); setRetryOrigins({});
            // Difficulty ranking is applied first; learning-history tiers then preserve that
            // ranking while keeping every age- and preference-eligible task available.
            const preferredPool = orderTasksByTopicPreference(valid, profile.difficultyPreference, levels, 0);
            const selectedTasks = prioritizeLearningTasks(preferredPool, allResults, getLatestResultPerTask);
            setTasks(selectedTasks);
            if (selectedTasks.length === 0) {
              setLoadError('Für dein Alter und die gewählte Schwierigkeitsstufe sind aktuell keine passenden Aufgaben verfügbar. Ändere die Einstellungen im Profil.');
            }
          }
        }
      })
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

  const task = tasks[taskIndex];
  const currentPayload = task?.payload;
  const orderedItems = useMemo(() => {
    if (task?.contentType !== 'ordering') return [];
    return (task.payload as OrderingPayload).items;
  }, [task]);

  useEffect(() => {
    if (task?.contentType === 'ordering') setOrdering(shuffleArray(orderedItems));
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
    setShowHint(false);
    setHintUsed(false);
  }, [task, orderedItems]);

  async function checkAnswer() {
    if (!task || !currentPayload || result !== null) return;
    let correct = false;
    if (task.contentType === 'single-choice') {
      const payload = currentPayload as SingleChoicePayload;
      correct = payload.correctOptionIds.includes(selectedOption);
    } else if (task.contentType === 'short-answer') {
      const payload = currentPayload as ShortAnswerPayload;
      const answer = normalizeAnswer(shortAnswer, payload.normalization);
      correct = payload.acceptedAnswers.some((accepted) => normalizeAnswer(accepted, payload.normalization) === answer);
    } else if (task.contentType === 'ordering') {
      const payload = currentPayload as OrderingPayload;
      correct = ordering.length === payload.correctOrderIds.length && ordering.every((item, index) => item.id === payload.correctOrderIds[index]);
    } else if (task.contentType === 'matching') {
      const payload = currentPayload as MatchingPayload;
      correct = payload.correctPairs.length === payload.leftItems.length && payload.correctPairs.every((pair) => matching[pair.leftId] === pair.rightId);
    }
    setResult(correct);
    if (correct) setScore((value) => value + 1);
    setSavingResult(true);
    try {
      const completedAt = new Date().toISOString();
      await saveTaskResult({
        id: `${task.id}:${completedAt}`, taskId: task.id, categoryId: task.categoryId, competenceId: task.competenceId, topicId: task.topicId,
        difficulty: task.difficulty, outcome: correct ? (hintUsed ? 'correct_supported' : 'correct_independent') : 'incorrect',
        attemptCount: 1, hintCount: hintUsed ? 1 : 0, completedAt, modelVersion: 1,
        ...(retryMode && retryOrigins[task.id] ? { retryOfResultId: retryOrigins[task.id] } : {}),
      });
      if (profile.difficultyPreference === 'adaptive' && !retryMode) {
        const [allResults, previous] = await Promise.all([
          getAllTaskResultsByTopic(task.topicId),
          getTopicPerformance(task.topicId),
        ]);
        const regularResults = allResults.filter((item) => !item.retryOfResultId);
        const decision = decideAdaptiveDifficulty(previous?.currentDifficulty ?? adaptiveLevels[task.topicId] ?? 'easy', allResults, task.topicId, previous?.lastAdjustmentResultId ?? null);
        setAdaptiveLevels((current) => ({ ...current, [task.topicId]: decision.difficulty }));
        await saveTopicPerformance({
          topicId: task.topicId, currentDifficulty: decision.difficulty,
          consecutiveIncorrect: regularResults.slice(0, 3).length === 3 && regularResults.slice(0, 3).every((item) => item.outcome === 'incorrect') ? 3 : 0,
          lastAdjustmentAt: decision.adjustmentResultId ? completedAt : previous?.lastAdjustmentAt ?? null,
          lastAdjustmentResultId: decision.adjustmentResultId ?? previous?.lastAdjustmentResultId ?? null,
          performanceModelVersion: PERFORMANCE_MODEL_VERSION, updatedAt: completedAt,
        });
      }
    } catch {
      setLearningStorageWarning('Dein Ergebnis wurde angezeigt, konnte aber nicht dauerhaft für die Schwierigkeitsanpassung gespeichert werden.');
    } finally {
      setSavingResult(false);
    }
  }

  function nextTask() {
    if (taskIndex >= tasks.length - 1) { setFinished(true); return; }
    const nextIndex = taskIndex + 1;
    const remaining = tasks.slice(nextIndex);
    const reordered = orderTasksByTopicPreference(remaining, profile.difficultyPreference, adaptiveLevels, nextIndex);
    setTasks([...tasks.slice(0,nextIndex),...reordered]);
    setTaskIndex(nextIndex);
    if (reordered.length === 0) {
      setSelectionNotice('Für deine Alters- und Schwierigkeitsauswahl sind keine weiteren passenden Aufgaben verfügbar. Ändere die Einstellungen im Profil, um weitere Aufgaben freizuschalten.');
      setFinished(true);
    } else {
      setSelectionNotice('');
    }
  }

function exitLearningMode() {
    window.history.pushState(null, '', `${window.location.pathname}#wissen`);
    setLearningMode(false);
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
        {learningStorageWarning && <p className="field-hint" role="status">{learningStorageWarning}</p>}
        {!loading && !loadError && tasks.length > 0 && !finished && task && (
          <section className="pilot-panel" aria-labelledby="pilot-task-title">
            <div className="pilot-progress-row">
              <div><span className="card-overline">{(KNOWLEDGE_WORLDS.find((world) => world.categoryId === task.categoryId)?.label ?? selectedWorld.label).toLocaleUpperCase('de-DE')}</span><h2 id="pilot-task-title">Aufgabe {taskIndex + 1} von {tasks.length}</h2></div>
              <span className="difficulty-pill">{difficultyLabel(task.difficulty)}</span>
            </div>
            <div className="progress-track" aria-label={`${taskIndex + 1} von ${tasks.length} Aufgaben`}><span style={{ width: `${((taskIndex + 1) / tasks.length) * 100}%` }} /></div>
            <p className="selection-context" role="status">{profile.age === null ? 'Altersfilter nicht eingerichtet' : `Altersfilter: ${profile.age} Jahre`} <span>·</span> {profile.difficultyPreference === 'adaptive' ? `Automatisch · ${difficultyLabel(task.difficulty)}${adaptiveLevels[task.topicId] ? ` (Themenlevel ${difficultyLabel(adaptiveLevels[task.topicId])})` : ''}` : profile.difficultyPreference === 'easy' ? 'Schwierigkeit: Leicht bevorzugt' : profile.difficultyPreference === 'balanced' ? 'Schwierigkeit: Ausgewogen' : 'Schwierigkeit: Anspruchsvoll'}</p>
            <div className="task-meta">{task.ageRange.max == null ? `ab ${task.ageRange.min} Jahren` : `${task.ageRange.min}–${task.ageRange.max} Jahre`} <span>·</span> {task.learningObjective}</div>
            <h3 className="task-prompt">{task.prompt}</h3>

            {task.contentType === 'single-choice' && (
              <div className="answer-options" aria-label="Antwortmöglichkeiten">
                {singleChoiceOptions.map((option, position) => (
                  <button key={option.id} className={`answer-option${selectedOption === option.id ? ' selected' : ''}${result !== null && (task.payload as SingleChoicePayload).correctOptionIds.includes(option.id) ? ' correct-answer' : ''}`} onClick={() => result === null && setSelectedOption(option.id)} disabled={result !== null} aria-pressed={selectedOption === option.id}>
                    <span className="answer-letter">{String.fromCharCode(65 + position)}</span><span>{option.text}</span>
                  </button>
                ))}
              </div>
            )}

            {task.contentType === 'short-answer' && (
              <label className="field-label task-input-label">Deine Antwort
                <input className="text-input task-answer-input" value={shortAnswer} onChange={(event) => setShortAnswer(event.target.value)} disabled={result !== null} placeholder="Ein Begriff (1–2 Wörter) …" />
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

            {task.hints.length > 0 && <div className="hint-area"><button className="text-action" onClick={() => { setShowHint((value) => !value); setHintUsed(true); }}>{showHint ? 'Hinweis ausblenden' : 'Hinweis anzeigen'}</button>{showHint && <p>{task.hints[0]}</p>}</div>}

            {result === null ? (
              <button className="primary-action" onClick={checkAnswer} disabled={
                task.contentType === 'single-choice' ? !selectedOption :
                task.contentType === 'short-answer' ? !shortAnswer.trim() :
                task.contentType === 'matching' ? (task.payload as MatchingPayload).leftItems.some((item) => !matching[item.id]) : false
              }>Antwort prüfen</button>
            ) : (
              <div className={`answer-feedback ${result ? 'is-correct' : 'is-incorrect'}`} role="status">
                <strong>{result ? 'Richtig beantwortet.' : 'Noch nicht richtig.'}</strong>
                <button className="primary-action feedback-next-action" onClick={nextTask} disabled={savingResult}>{savingResult ? 'Ergebnis wird gespeichert …' : taskIndex === tasks.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Aufgabe'}</button>
                <p>{task.explanation}</p>
                <div className="source-list">{task.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">Quelle: {source.label}{source.publisher ? ` · ${source.publisher}` : ''}</a>)}</div>
              </div>
            )}
          </section>
        )}
        {!loading && !loadError && finished && (
          <section className="panel pilot-result"><div className="card-overline">{retryMode ? "WIEDERHOLUNG ABGESCHLOSSEN" : "WISSENSWELT ABGESCHLOSSEN"}</div><h2>{retryMode ? "Dein Wiederholungsergebnis" : "Dein Ergebnis"}</h2><p className="pilot-score">{score} <span>von {tasks.length}</span></p><p>Richtige Antworten in dieser Sitzung. Ursprüngliche Ergebnisse bleiben erhalten; Wiederholungen werden separat gespeichert.</p>{selectionNotice && <p className="field-hint" role="status">{selectionNotice}</p>}<button className="primary-action" onClick={() => { setTasks((items) => shuffleArray(items)); setTaskIndex(0); setScore(0); setFinished(false); }}>{retryMode ? 'Wiederholung erneut starten' : 'Noch einmal starten'}</button></section>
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
            <div className="knowledge-world-copy"><span className="card-overline">WISSENSWELT</span><h2>{world.label}</h2><p>{world.description} Der Aufgabenbestand ist verfügbar und wird kontinuierlich erweitert.</p><div className="knowledge-world-meta"><span>{stats ? `${stats.count} Aufgaben` : "Aufgabenzahl wird geladen …"}</span><span>{stats ? `${stats.types} Aufgabentypen` : "Aufgabentypen …"}</span><span>{stats ? `${stats.difficulties} Schwierigkeitsstufen` : "Schwierigkeitsstufen …"}</span></div></div>
            <button className="primary-action knowledge-open" type="button" disabled={!stats || stats.count === 0} onClick={() => {
              setSelectedWorld(world);
              window.history.pushState(null, '', `${window.location.pathname}?world=${world.key}#wissen`);
              setLearningMode(true);
            }}>{stats?.count ? 'Aufgaben öffnen' : 'Noch nicht verfügbar'}</button>
          </section>
        );
      })}
      <div className="knowledge-note"><strong>Hinweis zur Qualitätssicherung</strong><p>Die Wissenswelten sind regulär in Nexoria integriert. Inhalte werden fortlaufend fachlich, didaktisch und technisch geprüft und erweitert. Lernhistorie und gezielte Wiederholung werden lokal gespeichert.</p></div>
      <EmptyPanel icon="layers" title="Weitere Wissenswelten folgen" text="Die weiteren Wissenswelten werden schrittweise ergänzt. Die Inhalte bleiben modular und unabhängig von der App-Oberfläche erweiterbar." />
    </>
  );
}
