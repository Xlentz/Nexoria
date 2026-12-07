import { getLatestResultsForCompetence } from '../engine/taskSelection';

/** Local learning-history foundation. No learning data is uploaded or synced. */
export type TaskOutcome = 'correct_independent' | 'correct_supported' | 'incorrect';
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface StoredTaskResult {
  id: string;
  taskId: string;
  competenceId: string;
  categoryId?: string;
  topicId?: string;
  difficulty: DifficultyLevel;
  outcome: TaskOutcome;
  attemptCount: number;
  hintCount: number;
  completedAt: string;
  modelVersion: 1;
  retryOfResultId?: string;
}

export interface StoredCompetencePerformance {
  competenceId: string;
  currentDifficulty: DifficultyLevel;
  consecutiveIncorrect: number;
  lastAdjustmentAt: string | null;
  lastAdjustmentResultId?: string | null;
  performanceModelVersion: 1 | 2;
  updatedAt: string;
}

const DATABASE_NAME = 'nexoria-learning';
const DATABASE_VERSION = 2;
const RESULTS_STORE = 'task-results';
const PERFORMANCE_STORE = 'competence-performance';
const TOPIC_PERFORMANCE_STORE = 'topic-performance';

let databasePromise: Promise<IDBDatabase> | null = null;

function openLearningDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB ist in diesem Browser nicht verfügbar.'));
  if (databasePromise) return databasePromise;

  let openingPromise: Promise<IDBDatabase>;
  openingPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    let wasBlocked = false;
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(RESULTS_STORE)) {
        const store = database.createObjectStore(RESULTS_STORE, { keyPath: 'id' });
        store.createIndex('by-competence-and-date', ['competenceId', 'completedAt'], { unique: false });
        store.createIndex('by-task', 'taskId', { unique: false });
      }
      if (!database.objectStoreNames.contains(PERFORMANCE_STORE)) {
        database.createObjectStore(PERFORMANCE_STORE, { keyPath: 'competenceId' });
      }
      const resultsStore = request.transaction!.objectStore(RESULTS_STORE);
      if (!resultsStore.indexNames.contains('by-topic-and-date')) {
        resultsStore.createIndex('by-topic-and-date', ['topicId', 'completedAt'], { unique: false });
      }
      if (!database.objectStoreNames.contains(TOPIC_PERFORMANCE_STORE)) {
        database.createObjectStore(TOPIC_PERFORMANCE_STORE, { keyPath: 'topicId' });
      }
    };
    request.onsuccess = () => {
      const database = request.result;
      if (wasBlocked) {
        database.close();
        return;
      }
      database.onversionchange = () => {
        if (databasePromise === openingPromise) databasePromise = null;
        database.close();
      };
      resolve(database);
    };
    request.onerror = () => {
      if (databasePromise === openingPromise) databasePromise = null;
      reject(request.error ?? new Error('Lernspeicher konnte nicht geöffnet werden.'));
    };
    request.onblocked = () => {
      wasBlocked = true;
      if (databasePromise === openingPromise) databasePromise = null;
      reject(new Error('Der Lernspeicher ist durch einen anderen App-Tab blockiert.'));
    };
  });
  databasePromise = openingPromise;
  return openingPromise;
}

export async function saveTaskResult(result: StoredTaskResult): Promise<void> {
  const database = await openLearningDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(RESULTS_STORE, 'readwrite');
    transaction.objectStore(RESULTS_STORE).put(result);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('Aufgabenergebnis konnte nicht gespeichert werden.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('Speichern des Aufgabenergebnisses wurde abgebrochen.'));
  });
}

export async function getRecentTaskResults(competenceId: string, limit = 8): Promise<StoredTaskResult[]> {
  const database = await openLearningDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(RESULTS_STORE, 'readonly');
    const request = transaction.objectStore(RESULTS_STORE).index('by-competence-and-date')
      .getAll(IDBKeyRange.bound([competenceId, ''], [competenceId, '\uffff']));
    request.onsuccess = () => {
      const results = (request.result as StoredTaskResult[])
        .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
        .slice(0, Math.max(1, limit));
      resolve(results);
    };
    request.onerror = () => reject(request.error ?? new Error('Lernhistorie konnte nicht gelesen werden.'));
  });
}


export async function getAllTaskResults(categoryId?: string): Promise<StoredTaskResult[]> {
  const database = await openLearningDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(RESULTS_STORE, 'readonly');
    const store = transaction.objectStore(RESULTS_STORE);
    const request = store.getAll();
    request.onsuccess = () => {
      const all = request.result as StoredTaskResult[];
      const results = categoryId
        ? all.filter((item) => item.categoryId === categoryId || (!item.categoryId && legacyCategoryForTopic(item.topicId) === categoryId))
        : all;
      resolve(results.sort((a, b) => b.completedAt.localeCompare(a.completedAt)));
    };
    request.onerror = () => reject(request.error ?? new Error('Lernhistorie konnte nicht gelesen werden.'));
  });
}

function legacyCategoryForTopic(topicId?: string): string | undefined {
  if (!topicId) return undefined;
  if (topicId.startsWith('nature.')) return 'knowledge.nature-environment';
  if (topicId.startsWith('thinking.')) return `thinking.${topicId.split('.')[1]}`;
  return undefined;
}


export function getLatestResultPerTask(results: StoredTaskResult[]): StoredTaskResult[] {
  const latest = new Map<string, StoredTaskResult>();
  for (const result of results) {
    const current = latest.get(result.taskId);
    if (!current || result.completedAt > current.completedAt ||
      (result.completedAt === current.completedAt && result.id > current.id)) {
      latest.set(result.taskId, result);
    }
  }
  return [...latest.values()].sort((a, b) => b.completedAt.localeCompare(a.completedAt));
}

export async function getCurrentTaskResults(competenceId: string): Promise<StoredTaskResult[]> {
  const results = await getAllTaskResults();
  return getLatestResultsForCompetence(results, competenceId, getLatestResultPerTask);
}

export async function getOpenIncorrectResults(competenceId: string): Promise<StoredTaskResult[]> {
  return (await getCurrentTaskResults(competenceId)).filter((item) => item.outcome === 'incorrect');
}

export async function saveCompetencePerformance(performance: StoredCompetencePerformance): Promise<void> {
  const database = await openLearningDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(PERFORMANCE_STORE, 'readwrite');
    transaction.objectStore(PERFORMANCE_STORE).put(performance);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('Kompetenzprofil konnte nicht gespeichert werden.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('Speichern des Kompetenzprofils wurde abgebrochen.'));
  });
}

export async function getCompetencePerformance(competenceId: string): Promise<StoredCompetencePerformance | null> {
  const database = await openLearningDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PERFORMANCE_STORE, 'readonly');
    const request = transaction.objectStore(PERFORMANCE_STORE).get(competenceId);
    request.onsuccess = () => resolve((request.result as StoredCompetencePerformance | undefined) ?? null);
    request.onerror = () => reject(request.error ?? new Error('Kompetenzprofil konnte nicht gelesen werden.'));
  });
}



export async function getAllTaskResultsByTopic(topicId: string): Promise<StoredTaskResult[]> {
  const database = await openLearningDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(RESULTS_STORE, 'readonly');
    const request = transaction.objectStore(RESULTS_STORE).index('by-topic-and-date')
      .getAll(IDBKeyRange.bound([topicId, ''], [topicId, '\uffff']));
    request.onsuccess = () => resolve((request.result as StoredTaskResult[]).sort((a,b) => b.completedAt.localeCompare(a.completedAt)));
    request.onerror = () => reject(request.error ?? new Error('Themenbezogene Lernhistorie konnte nicht gelesen werden.'));
  });
}

export async function getOpenIncorrectResultsByTopic(topicId: string): Promise<StoredTaskResult[]> {
  return getLatestResultPerTask(await getAllTaskResultsByTopic(topicId)).filter(item => item.outcome === 'incorrect');
}

export interface StoredTopicPerformance {
  topicId: string;
  currentDifficulty: DifficultyLevel;
  consecutiveIncorrect: number;
  lastAdjustmentAt: string | null;
  lastAdjustmentResultId?: string | null;
  performanceModelVersion: 2;
  updatedAt: string;
}

export async function saveTopicPerformance(performance: StoredTopicPerformance): Promise<void> {
  const database = await openLearningDatabase();
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(TOPIC_PERFORMANCE_STORE, 'readwrite');
    transaction.objectStore(TOPIC_PERFORMANCE_STORE).put(performance);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error ?? new Error('Themenprofil konnte nicht gespeichert werden.'));
    transaction.onabort = () => reject(transaction.error ?? new Error('Speichern des Themenprofils wurde abgebrochen.'));
  });
}

export async function getTopicPerformance(topicId: string): Promise<StoredTopicPerformance | null> {
  const database = await openLearningDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(TOPIC_PERFORMANCE_STORE, 'readonly');
    const request = transaction.objectStore(TOPIC_PERFORMANCE_STORE).get(topicId);
    request.onsuccess = () => resolve((request.result as StoredTopicPerformance | undefined) ?? null);
    request.onerror = () => reject(request.error ?? new Error('Themenprofil konnte nicht gelesen werden.'));
  });
}

/**
 * Permanently removes all Nexoria learning events and adaptive performance data
 * from this installation. The app shell, service worker and content packages are untouched.
 */
export async function resetAllLearningData(): Promise<void> {
  if (typeof indexedDB === 'undefined') {
    throw new Error('Der lokale Lernspeicher ist in diesem Browser nicht verfügbar.');
  }
  if (databasePromise) {
    try {
      const database = await databasePromise;
      database.close();
    } catch {
      // A failed prior open must not prevent an explicit reset attempt.
    }
    databasePromise = null;
  }
  await new Promise<void>((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DATABASE_NAME);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error ?? new Error('Der Lernspeicher konnte nicht vollständig gelöscht werden.'));
    request.onblocked = () => reject(new Error('Der Lernspeicher ist noch in einem anderen Nexoria-Tab geöffnet. Bitte andere Nexoria-Tabs schließen und erneut versuchen.'));
  });
}
