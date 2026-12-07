import { useEffect, useMemo, useRef, useState } from 'react';
import { EmptyPanel, PageHeading } from '../shared';
import type { UserProfile } from '../../types';
import type { DifficultyLevel } from '../../storage/learning';
import { getAllTaskResults, getAllTaskResultsByTopic, getLatestResultPerTask, saveTaskResult } from '../../storage/learning';
import { orderTasksByTopicPreference } from '../../engine/difficultyPreference';
import { prioritizeLearningTasks } from '../../engine/taskSelection';

type KnowledgeWorld = { key: 'nature' | 'math' | 'history-world' | 'science-space' | 'technology-digital' | 'sport-movement' | 'language-communication'; categoryId: string; label: string; path: string; icon: string; description: string };
const KNOWLEDGE_WORLDS: KnowledgeWorld[] = [
  { key: 'nature', categoryId: 'knowledge.nature-environment', label: 'Natur & Umwelt', path: 'content/knowledge/natur-umwelt/tasks.json', icon: '🌿', description: 'Entdecke Zusammenhänge in Natur, Klima und Umwelt.' },
  { key: 'math', categoryId: 'knowledge.numbers-mathematics', label: 'Zahlen & Mathematik', path: 'content/knowledge/zahlen-mathematik/tasks.json', icon: '🔢', description: 'Trainiere Rechnen, Größen, Geometrie, Algebra sowie Daten und Zufall.' },
  { key: 'history-world', categoryId: 'knowledge.history-world', label: 'Geschichte & Welt', path: 'content/knowledge/geschichte-welt/tasks.json', icon: '🏛️', description: 'Entdecke historische Epochen, Kulturen und wichtige Entwicklungen der Weltgeschichte.' },
  { key: 'science-space', categoryId: 'knowledge.science-space', label: 'Wissenschaft & Weltall', path: 'content/knowledge/wissenschaft-welt/tasks.json', icon: '🔬', description: 'Entdecke Astronomie, Physik, Chemie und wissenschaftliche Methoden.' },
  { key: 'technology-digital', categoryId: 'knowledge.technology-digital', label: 'Technik & Digitales', path: 'content/knowledge/technik-digitales/tasks.json', icon: '💻', description: 'Verstehe Computer, Betriebssysteme, Netzwerke, Programmierung und digitale Daten.' },
  { key: 'sport-movement', categoryId: 'knowledge.sport-movement', label: 'Sport & Bewegung', path: 'content/knowledge/sport-bewegung/tasks.json', icon: '🏃', description: 'Entdecke Körper & Bewegung, Training, Sportgeschichte, Fair Play und Inklusion.' },
  { key: 'language-communication', categoryId: 'knowledge.language-communication', label: 'Sprache & Kommunikation', path: 'content/knowledge/sprache-kommunikation/tasks.json', icon: '🗣️', description: 'Trainiere Sprache, Grammatik, Textverständnis, Kommunikation und Englisch im Alltag.' },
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
type ContentTaskBase = {
  schemaVersion: string;
  id: string;
  contentVersion: number;
  locale: string;
  domain: 'knowledge';
  categoryId: string;
  topicId: string;
  competenceId: string;
  title: string | null;
  prompt: string;
  explanation: string;
  difficulty: Difficulty;
  learningObjective: string;
  hints: string[];
  sources: Source[];
  status: 'draft' | 'reviewed' | 'published' | 'retired';
};
type ContentTask =
  | (ContentTaskBase & { contentType: 'single-choice'; payload: SingleChoicePayload })
  | (ContentTaskBase & { contentType: 'short-answer'; payload: ShortAnswerPayload })
  | (ContentTaskBase & { contentType: 'ordering'; payload: OrderingPayload })
  | (ContentTaskBase & { contentType: 'matching'; payload: MatchingPayload });

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isOption(value: unknown): value is Option {
  return isRecord(value) && isNonEmptyString(value.id) && isNonEmptyString(value.text);
}

function hasUniqueIds(items: unknown[]): items is Option[] {
  if (!items.every(isOption)) return false;
  return new Set(items.map((item) => item.id)).size === items.length;
}

function isSource(value: unknown): value is Source {
  return isRecord(value) && isNonEmptyString(value.label) && isNonEmptyString(value.url) &&
    /^https?:\/\//i.test(value.url) && isNonEmptyString(value.checkedAt) &&
    (value.publisher === undefined || value.publisher === null || typeof value.publisher === 'string');
}

function isPublishedKnowledgeTask(item: unknown, categoryId: string): item is ContentTask {
  const testMode = new URLSearchParams(window.location.search).get('nexoriaTest') === '1';
  const isPublished = isRecord(item) && item.status === 'published';
  const isExplicitTestFixture = testMode && isRecord(item) && item.status === 'draft' &&
    typeof item.title === 'string' && item.title.startsWith('[TEST] ');
  if (!isRecord(item) || (!isPublished && !isExplicitTestFixture) || item.domain !== 'knowledge' || item.categoryId !== categoryId) return false;
  if (!isNonEmptyString(item.schemaVersion) || !isNonEmptyString(item.id) ||
      !Number.isInteger(item.contentVersion) || Number(item.contentVersion) < 1 ||
      !isNonEmptyString(item.locale) || !isNonEmptyString(item.topicId) || !isNonEmptyString(item.competenceId) ||
      !isNonEmptyString(item.prompt) || !isNonEmptyString(item.explanation) ||
      !isNonEmptyString(item.learningObjective) || !['easy', 'medium', 'hard'].includes(String(item.difficulty)) ||
      !(item.title === null || typeof item.title === 'string') ||
      !Array.isArray(item.hints) || !item.hints.every((hint) => typeof hint === 'string') ||
      !Array.isArray(item.sources) || !item.sources.every(isSource) || !isRecord(item.payload)) return false;

  const payload = item.payload;
  if (item.contentType === 'single-choice') {
    const options = payload.options;
    const correctIds = payload.correctOptionIds;
    return Array.isArray(options) && options.length >= 2 && hasUniqueIds(options) &&
      Array.isArray(correctIds) && correctIds.length === 1 &&
      correctIds.every((id) => typeof id === 'string' && options.some((option) => option.id === id));
  }
  if (item.contentType === 'short-answer') {
    return isNonEmptyString(payload.expectedAnswer) && Array.isArray(payload.acceptedAnswers) &&
      payload.acceptedAnswers.length > 0 && payload.acceptedAnswers.every(isNonEmptyString) &&
      Array.isArray(payload.normalization) && payload.normalization.every((rule) => isNonEmptyString(rule));
  }
  if (item.contentType === 'ordering') {
    const items = payload.items;
    const correctIds = payload.correctOrderIds;
    if (!Array.isArray(items) || items.length < 2 || !hasUniqueIds(items) ||
        !Array.isArray(correctIds) || correctIds.length !== items.length ||
        !correctIds.every((id) => typeof id === 'string')) return false;
    return new Set(correctIds).size === items.length && items.every((entry) => correctIds.includes(entry.id));
  }
  if (item.contentType === 'matching') {
    const leftItems = payload.leftItems;
    const rightItems = payload.rightItems;
    const pairs = payload.correctPairs;
    if (!Array.isArray(leftItems) || leftItems.length === 0 || !hasUniqueIds(leftItems) ||
        !Array.isArray(rightItems) || rightItems.length === 0 || !hasUniqueIds(rightItems) ||
        !Array.isArray(pairs) || pairs.length !== leftItems.length || !pairs.every((pair) =>
          isRecord(pair) && isNonEmptyString(pair.leftId) && isNonEmptyString(pair.rightId))) return false;
    const leftIds = new Set(leftItems.map((entry) => entry.id));
    const rightIds = new Set(rightItems.map((entry) => entry.id));
    const pairLeftIds = pairs.map((pair) => (pair as Record<string, unknown>).leftId as string);
    const pairRightIds = pairs.map((pair) => (pair as Record<string, unknown>).rightId as string);
    return pairLeftIds.every((id) => leftIds.has(id)) && pairRightIds.every((id) => rightIds.has(id)) &&
      new Set(pairLeftIds).size === pairLeftIds.length;
  }
  return false;
}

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
  const [savingResult, setSavingResult] = useState(false);
  const [selectionNotice, setSelectionNotice] = useState('');

  // Karten-Metadaten aller integrierten Wissenswelten werden aus ihren Content-Dateien gelesen.
  useEffect(() => {
    let cancelled = false;
    Promise.all(KNOWLEDGE_WORLDS.map(async (world) => {
      try {
        const response = await fetch(getContentUrl(world.path), { cache: 'no-store' });
        if (!response.ok) throw new Error(`Inhaltsdatei konnte nicht geladen werden (${response.status}).`);
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error('Ungültiges Aufgabenformat.');
        const valid = data.filter((item): item is ContentTask => isPublishedKnowledgeTask(item, world.categoryId));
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
      try {
        const response = await fetch(getContentUrl(world.path), { cache: 'no-store' });
        if (!response.ok) throw new Error(`Inhaltsdatei für ${world.label} konnte nicht geladen werden (${response.status}).`);
        const data: unknown = await response.json();
        if (!Array.isArray(data)) throw new Error(`Die Inhaltsdatei für ${world.label} hat kein gültiges Listenformat.`);
        // Unpublished, retired or malformed rows are skipped individually. They never
        // invalidate an otherwise usable content package and are not rendered.
        return data.filter((item): item is ContentTask => isPublishedKnowledgeTask(item, world.categoryId));
      } catch (error) {
        if (worldsToLoad.length === 1) throw error;
        return [] as ContentTask[];
      }
    })).then(async (worldData) => {
      const valid = worldData.flat();
      setTaskIndex(0); setScore(0); setFinished(false); setTasks([]);
      if (new URLSearchParams(window.location.search).get('repeat') === 'wrong') {
        if (valid.length === 0) {
          if (!cancelled) setLoadError('Es sind derzeit keine veröffentlichten Wissensaufgaben für eine Wiederholung verfügbar.');
          return;
        }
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
          if (retryTasks.length === 0) setLoadError('Es gibt aktuell keine offenen falsch beantworteten, veröffentlichten Aufgaben.');
        }
        return;
      }
      if (valid.length === 0) {
        if (!cancelled) {
          setRetryMode(false);
          setRetryOrigins({});
          setTasks([]);
          setSelectionNotice('Für diese Wissenswelt sind aktuell noch keine redaktionell freigegebenen Aufgaben veröffentlicht.');
        }
        return;
      }
      const topics = [...new Set(valid.map((item) => item.topicId))];
      const topicResults = await Promise.all(topics.map(async (topicId) => getAllTaskResultsByTopic(topicId)));
      const allResults = topicResults.flat();
      if (!cancelled) {
        setRetryMode(false); setRetryOrigins({});
        setSelectionNotice('');
        const preferredPool = orderTasksByTopicPreference(valid, profile.difficultyPreference);
        const selectedTasks = prioritizeLearningTasks(preferredPool, allResults, getLatestResultPerTask);
        setTasks(selectedTasks);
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
    setHintLevel(0);
    setLearningStorageWarning('');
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
    window.history.pushState(null, '', `${window.location.pathname}${new URLSearchParams(window.location.search).get('nexoriaTest') === '1' ? '?nexoriaTest=1' : ''}#wissen`);
    setLearningMode(false);
    setLearningStorageWarning('');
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
        {learningStorageWarning && <p className="field-hint" role="status">{learningStorageWarning}</p>}
        {!loading && !loadError && tasks.length === 0 && !finished && <section className="panel pilot-panel" role="status"><h2>Noch keine Aufgaben veröffentlicht</h2><p>{selectionNotice || 'Für diesen Bereich stehen aktuell keine redaktionell freigegebenen Aufgaben bereit.'}</p><button className="secondary-action" onClick={exitLearningMode}>Zurück zu den Wissenswelten</button></section>}
        {!loading && !loadError && tasks.length > 0 && !finished && task && (
          <section className="pilot-panel" aria-labelledby="pilot-task-title">
            <div className="pilot-progress-row">
              <div><span className="card-overline">{(KNOWLEDGE_WORLDS.find((world) => world.categoryId === task.categoryId)?.label ?? selectedWorld.label).toLocaleUpperCase('de-DE')}</span><h2 id="pilot-task-title">Aufgabe {taskIndex + 1} von {tasks.length}</h2></div>
              <span className="difficulty-pill">{difficultyLabel(task.difficulty)}</span>
            </div>
            <div className="progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={taskIndex + 1} aria-label="Fortschritt in der Wissenswelt"><span style={{ width: `${((taskIndex + 1) / tasks.length) * 100}%` }} /></div>
            <p className="selection-context" role="status">Deine Schwierigkeitspräferenz: {profile.difficultyPreference === 'easy' ? 'Leicht' : profile.difficultyPreference === 'hard' ? 'Schwer' : 'Mittel'} <span>·</span> Diese Aufgabe: {difficultyLabel(task.difficulty)}</p>
            <div className="task-meta">{task.learningObjective}</div>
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
              <div className={`answer-feedback ${result ? 'is-correct' : 'is-incorrect'}`} role="status">
                <strong>{result ? 'Richtig beantwortet.' : 'Noch nicht richtig.'}</strong>
                <button className="primary-action feedback-next-action" onClick={nextTask} disabled={savingResult}>{savingResult ? 'Ergebnis wird gespeichert …' : taskIndex === tasks.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Aufgabe'}</button>
                {!result && task.contentType !== 'single-choice' && <p className="correct-answer-details"><strong>Gesuchte Lösung:</strong> {correctAnswerText(task)}</p>}
                <p>{task.explanation}</p>
                {task.sources.length > 0 && <>
                  <p className="source-disclaimer">Externe Quellen öffnen Websites außerhalb von Nexoria.</p>
                  <div className="source-list">{task.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">Quelle: {source.label}{source.publisher ? ` · ${source.publisher}` : ''}</a>)}</div>
                </>}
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
            <div className="knowledge-world-copy"><span className="card-overline">WISSENSWELT</span><h2>{world.label}</h2><p>{world.description}</p><div className="knowledge-world-meta"><span>{stats ? `${stats.count} ${new URLSearchParams(window.location.search).get('nexoriaTest') === '1' ? 'Test-/freigegebene Aufgaben' : 'freigegebene Aufgaben'}` : "Freigabestand wird geladen …"}</span><span>{stats ? `${stats.types} Aufgabentypen` : "Aufgabentypen …"}</span><span>{stats ? `${stats.difficulties} Schwierigkeitsstufen` : "Schwierigkeitsstufen …"}</span></div></div>
            <button className="primary-action knowledge-open" type="button" disabled={!stats || stats.count === 0} onClick={() => {
              setSelectedWorld(world);
              const params = new URLSearchParams();
              params.set('world', world.key);
              if (new URLSearchParams(window.location.search).get('nexoriaTest') === '1') params.set('nexoriaTest', '1');
              window.history.pushState(null, '', `${window.location.pathname}?${params.toString()}#wissen`);
              setLearningMode(true);
            }}>{stats?.count ? 'Aufgaben öffnen' : 'Noch keine freigegebenen Aufgaben'}</button>
          </section>
        );
      })}
      <div className="knowledge-note"><strong>Hinweis zur Qualitätssicherung</strong><p>In Nexoria erscheinen ausschließlich redaktionell veröffentlichte und technisch validierte Aufgaben. Entwürfe und geprüfte, aber noch nicht veröffentlichte Inhalte bleiben unsichtbar.</p></div>
      <EmptyPanel icon="layers" title="Weitere Themen folgen" text="Die sieben Wissenswelten sind als Struktur vorbereitet. Weitere freigegebene Inhalte werden ergänzt, sobald sie redaktionell veröffentlicht sind." />
    </>
  );
}
