import { isPublishedContentTask, type ContentTask } from '../knowledge/knowledgeContent';

/**
 * Tab „Lernen“: schulische Lerneinheiten. Sie sind unabhängig von den Wissenswelten
 * und vom Denkraum und haben einen eigenen, lokalen Lernstand.
 *
 * Dateien (public/content/learning/):
 *   units.json                 Verzeichnis aller Lerneinheiten
 *   <einheit>/unit.json        Erklärteil (Lernkarten)
 *   <einheit>/tasks.json       Übungen im Inhaltsschema 1.5 (domain "learning")
 */
export type LearningUnitSummary = {
  id: string; subject: string; grade: number; title: string; summary: string;
  unitPath: string; tasksPath: string; lessonCount: number; taskCount: number;
};
export type Lesson = { id: string; title: string; text: string[]; examples: string[]; tip: string | null };
export type LearningUnit = {
  id: string; categoryId: string; subject: string; grade: number; title: string; summary: string;
  curriculum: string; lessons: Lesson[];
};

function contentUrl(path: string) {
  const appBase = new URL(import.meta.env.BASE_URL, document.baseURI);
  return new URL(path, appBase).toString();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

const SAFE_PATH = /^content\/learning\/[a-z0-9-]+\/(?:unit|tasks)\.json$/;

function isUnitSummary(value: unknown): value is LearningUnitSummary {
  return isRecord(value) && isText(value.id) && isText(value.subject) && Number.isInteger(value.grade) &&
    isText(value.title) && isText(value.summary) && isText(value.unitPath) && SAFE_PATH.test(value.unitPath) &&
    isText(value.tasksPath) && SAFE_PATH.test(value.tasksPath) &&
    Number.isInteger(value.lessonCount) && Number.isInteger(value.taskCount);
}

function isLesson(value: unknown): value is Lesson {
  return isRecord(value) && isText(value.id) && isText(value.title) &&
    Array.isArray(value.text) && value.text.every(isText) &&
    Array.isArray(value.examples) && value.examples.every(isText) &&
    (value.tip === null || isText(value.tip));
}

async function fetchJson(path: string, what: string): Promise<unknown> {
  const response = await fetch(contentUrl(path), { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${what} konnte nicht geladen werden (${response.status}).`);
  return response.json();
}

export async function loadLearningUnits(): Promise<LearningUnitSummary[]> {
  const data = await fetchJson('content/learning/units.json', 'Das Verzeichnis der Lerneinheiten');
  if (!isRecord(data) || data.format !== 1 || !Array.isArray(data.units)) throw new Error('Das Verzeichnis der Lerneinheiten hat ein ungültiges Format.');
  return data.units.filter(isUnitSummary);
}

export async function loadLearningUnit(summary: LearningUnitSummary): Promise<{ unit: LearningUnit; tasks: ContentTask[] }> {
  const [unitData, taskData] = await Promise.all([
    fetchJson(summary.unitPath, 'Der Erklärteil'),
    fetchJson(summary.tasksPath, 'Die Übungen'),
  ]);
  if (!isRecord(unitData) || unitData.status !== 'published' || unitData.id !== summary.id || !isText(unitData.categoryId) ||
      !isText(unitData.title) || !isText(unitData.curriculum) || !Array.isArray(unitData.lessons) || !unitData.lessons.every(isLesson)) {
    throw new Error('Der Erklärteil dieser Lerneinheit hat ein ungültiges Format.');
  }
  const unit: LearningUnit = {
    id: unitData.id as string, categoryId: unitData.categoryId, subject: summary.subject, grade: summary.grade,
    title: unitData.title, summary: summary.summary, curriculum: unitData.curriculum, lessons: unitData.lessons as Lesson[],
  };
  if (!Array.isArray(taskData)) throw new Error('Die Übungen dieser Lerneinheit haben kein gültiges Listenformat.');
  const tasks = taskData.filter((item): item is ContentTask => isPublishedContentTask(item, unit.categoryId, 'learning'));
  return { unit, tasks };
}

/* ── Lokaler Lernstand des Tabs „Lernen“ (unabhängig von der Lernhistorie der Wissenswelten) ── */

export const LEARNING_PROGRESS_KEY = 'nexoria.lernen.v1';
type UnitProgress = { solved: string[]; lastScore: number | null; lastTotal: number | null; rounds: number };
type ProgressStore = Record<string, UnitProgress>;

function readStore(): ProgressStore {
  try {
    const raw = window.localStorage.getItem(LEARNING_PROGRESS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return isRecord(parsed) ? parsed as ProgressStore : {};
  } catch {
    return {};
  }
}

export function getUnitProgress(unitId: string): UnitProgress {
  const entry = readStore()[unitId];
  return {
    solved: Array.isArray(entry?.solved) ? entry.solved.filter((id) => typeof id === 'string') : [],
    lastScore: typeof entry?.lastScore === 'number' ? entry.lastScore : null,
    lastTotal: typeof entry?.lastTotal === 'number' ? entry.lastTotal : null,
    rounds: typeof entry?.rounds === 'number' ? entry.rounds : 0,
  };
}

/** Speichert das Ergebnis einer Übungsrunde. Gibt false zurück, wenn der Speicher nicht verfügbar ist. */
export function saveRoundResult(unitId: string, correctTaskIds: string[], score: number, total: number): boolean {
  try {
    const store = readStore();
    const current = getUnitProgress(unitId);
    store[unitId] = {
      solved: [...new Set([...current.solved, ...correctTaskIds])],
      lastScore: score, lastTotal: total, rounds: current.rounds + 1,
    };
    window.localStorage.setItem(LEARNING_PROGRESS_KEY, JSON.stringify(store));
    return true;
  } catch {
    return false;
  }
}

/**
 * Übungsrunde: Aufgaben, die noch nie richtig gelöst wurden, kommen zuerst. Innerhalb davon wird
 * reihum aus den Themen der Einheit (z. B. je Zeitform) gezogen, damit jede Runde gemischt ist.
 */
export function pickRound<T extends { id: string; topicId: string }>(tasks: T[], solved: string[], size: number, shuffle: <U>(items: U[]) => U[]): T[] {
  const solvedSet = new Set(solved);
  const interleave = (items: T[]) => {
    const groups = new Map<string, T[]>();
    for (const task of shuffle(items)) groups.set(task.topicId, [...(groups.get(task.topicId) ?? []), task]);
    const queues = shuffle([...groups.values()]);
    const out: T[] = [];
    while (queues.some((queue) => queue.length > 0)) {
      for (const queue of queues) { const next = queue.shift(); if (next) out.push(next); }
    }
    return out;
  };
  const picked = [...interleave(tasks.filter((task) => !solvedSet.has(task.id))), ...interleave(tasks.filter((task) => solvedSet.has(task.id)))].slice(0, size);
  // Die Reihenfolge innerhalb der Runde mischen, damit die Themen nicht in festem Takt wechseln.
  return shuffle(picked);
}
