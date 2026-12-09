import type { DifficultyLevel } from '../../storage/learning';

/**
 * Shared knowledge-world catalogue and production content filter.
 * Start page and knowledge page must use the same definition of a
 * "published" task, otherwise counts and loaded task pools diverge.
 */
export type KnowledgeWorld = { key: 'nature' | 'math' | 'history-world' | 'science-space' | 'technology-digital' | 'sport-movement' | 'language-communication'; categoryId: string; label: string; path: string; icon: string; description: string };
export const KNOWLEDGE_WORLDS: KnowledgeWorld[] = [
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

export type Difficulty = DifficultyLevel;
export type Option = { id: string; text: string };
export type Source = { label: string; url: string; publisher?: string | null; checkedAt: string };
export type SingleChoicePayload = { options: Option[]; correctOptionIds: string[] };
export type ShortAnswerPayload = { expectedAnswer: string; acceptedAnswers: string[]; normalization: string[] };
export type OrderingPayload = { items: Option[]; correctOrderIds: string[] };
export type MatchingPayload = { leftItems: Option[]; rightItems: Option[]; correctPairs: { leftId: string; rightId: string }[] };
type ContentTaskBase = {
  schemaVersion: string;
  id: string;
  contentVersion: number;
  locale: string;
  domain: 'knowledge' | 'learning';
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
export type ContentTask =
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

export function isPublishedKnowledgeTask(item: unknown, categoryId: string): item is ContentTask {
  return isPublishedContentTask(item, categoryId, 'knowledge');
}

/** Same structural check for the knowledge worlds and the learning units of the "Lernen" tab. */
export function isPublishedContentTask(item: unknown, categoryId: string, domain: 'knowledge' | 'learning'): item is ContentTask {
  if (!isRecord(item) || item.status !== 'published' || item.domain !== domain || item.categoryId !== categoryId) return false;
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

const worldTaskCache = new Map<string, Promise<ContentTask[]>>();

/**
 * Loads the published, structurally valid tasks of one knowledge world.
 * Successful loads are kept in memory for the current app session so that
 * catalogue cards, start page and learning mode do not download the same
 * content file repeatedly. Failed loads are not cached and can be retried.
 */
export function loadPublishedWorldTasks(world: KnowledgeWorld): Promise<ContentTask[]> {
  const cached = worldTaskCache.get(world.path);
  if (cached) return cached;
  const pending = (async () => {
    // 'no-cache' revalidates with the server: unchanged files are answered with 304
    // instead of being downloaded again, changed files are always fresh.
    const response = await fetch(getContentUrl(world.path), { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Inhaltsdatei für ${world.label} konnte nicht geladen werden (${response.status}).`);
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error(`Die Inhaltsdatei für ${world.label} hat kein gültiges Listenformat.`);
    // Unpublished, retired or malformed rows are skipped individually. They never
    // invalidate an otherwise usable content package and are not rendered.
    return data.filter((item): item is ContentTask => isPublishedKnowledgeTask(item, world.categoryId));
  })();
  worldTaskCache.set(world.path, pending);
  pending.catch(() => { if (worldTaskCache.get(world.path) === pending) worldTaskCache.delete(world.path); });
  return pending;
}

export type WorldSummary = { count: number; types: number; difficulties: number; taskIds: string[] };

function isCatalogEntry(value: unknown): value is { count: number; types: string[]; difficulties: string[]; taskIds: string[] } {
  return isRecord(value) && Number.isInteger(value.count) && Array.isArray(value.types) && Array.isArray(value.difficulties) &&
    Array.isArray(value.taskIds) && value.taskIds.every((id) => typeof id === 'string') && value.taskIds.length === value.count;
}

let catalogPromise: Promise<Record<string, WorldSummary> | null> | null = null;

/**
 * Reads the build-generated catalog (content/knowledge/catalog.json). Returns null
 * if it is missing or malformed, e.g. in the dev server, where no catalog exists.
 */
function loadCatalogFile(): Promise<Record<string, WorldSummary> | null> {
  catalogPromise ??= (async () => {
    try {
      const response = await fetch(getContentUrl('content/knowledge/catalog.json'), { cache: 'no-cache' });
      if (!response.ok) return null;
      const data: unknown = await response.json();
      if (!isRecord(data) || data.schema !== 1 || !isRecord(data.worlds)) return null;
      const worlds = data.worlds;
      const summaries: Record<string, WorldSummary> = {};
      for (const world of KNOWLEDGE_WORLDS) {
        const file = worlds[world.path];
        const entry = isRecord(file) ? file[world.categoryId] : undefined;
        summaries[world.key] = isCatalogEntry(entry)
          ? { count: entry.count, types: entry.types.length, difficulties: entry.difficulties.length, taskIds: entry.taskIds }
          : { count: 0, types: 0, difficulties: 0, taskIds: [] };
      }
      return summaries;
    } catch {
      return null;
    }
  })();
  const pending = catalogPromise;
  pending.then((value) => { if (value === null && catalogPromise === pending) catalogPromise = null; });
  return pending;
}

/**
 * Per-world summary for the knowledge overview and the start page. Uses the small
 * catalog when available and falls back to the full task files otherwise.
 * A world whose file cannot be loaded is reported with count 0 and `failed: true`.
 */
export async function loadWorldSummaries(): Promise<Record<string, WorldSummary & { failed?: boolean }>> {
  const catalog = await loadCatalogFile();
  if (catalog) return catalog;
  const entries = await Promise.all(KNOWLEDGE_WORLDS.map(async (world) => {
    try {
      const valid = await loadPublishedWorldTasks(world);
      return [world.key, {
        count: valid.length,
        types: new Set(valid.map((item) => item.contentType)).size,
        difficulties: new Set(valid.map((item) => item.difficulty)).size,
        taskIds: valid.map((item) => item.id),
      }] as const;
    } catch {
      return [world.key, { count: 0, types: 0, difficulties: 0, taskIds: [], failed: true }] as const;
    }
  }));
  return Object.fromEntries(entries);
}

/**
 * IDs of all published knowledge tasks. Returns null if any world could not be
 * loaded, so callers can fall back instead of under-counting.
 */
export async function loadPublishedKnowledgeTaskIds(): Promise<Set<string> | null> {
  const summaries = await loadWorldSummaries();
  if (Object.values(summaries).some((summary) => summary.failed)) return null;
  return new Set(Object.values(summaries).flatMap((summary) => summary.taskIds));
}
