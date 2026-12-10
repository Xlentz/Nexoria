/**
 * Fortschritt in der Denkwerkstatt, je Denkbereich auf diesem Gerät gespeichert.
 * So geht es nach dem Schließen der App an derselben Stelle weiter.
 */
export const THINKING_PROGRESS_KEY = 'nexoria.denken.v1';

export type ThinkingProgress = {
  /** ID der Aufgabe, mit der es weitergeht */
  nextTaskId: string | null;
  /** Anzahl bereits beantworteter Aufgaben in diesem Durchgang */
  answered: number;
  /** davon richtig */
  score: number;
  /** Zahl der Aufgaben beim letzten Speichern */
  total: number;
  updatedAt: string;
};

type Store = Record<string, ThinkingProgress>;

function readStore(): Store {
  try {
    const raw = window.localStorage.getItem(THINKING_PROGRESS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Store : {};
  } catch {
    return {};
  }
}

function writeStore(store: Store) {
  try {
    window.localStorage.setItem(THINKING_PROGRESS_KEY, JSON.stringify(store));
  } catch {
    /* Speichern nicht möglich (z. B. privater Modus) – die Runde läuft trotzdem weiter. */
  }
}

export function loadThinkingProgress(categoryId: string): ThinkingProgress | null {
  const entry = readStore()[categoryId];
  if (!entry || typeof entry.answered !== 'number' || entry.answered <= 0) return null;
  return entry;
}

export function saveThinkingProgress(categoryId: string, progress: Omit<ThinkingProgress, 'updatedAt'>) {
  const store = readStore();
  store[categoryId] = { ...progress, updatedAt: new Date().toISOString() };
  writeStore(store);
}

export function clearThinkingProgress(categoryId: string) {
  const store = readStore();
  delete store[categoryId];
  writeStore(store);
}

/** Position, an der es weitergeht – robust gegen geänderte Aufgabenlisten. */
export function resumeIndex(progress: ThinkingProgress | null, taskIds: string[]): number {
  if (!progress || taskIds.length === 0) return 0;
  const byId = progress.nextTaskId ? taskIds.indexOf(progress.nextTaskId) : -1;
  if (byId >= 0) return byId;
  return Math.min(Math.max(progress.answered, 0), taskIds.length - 1);
}
