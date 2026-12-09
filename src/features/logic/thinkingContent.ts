import type { DifficultyLevel } from '../../storage/learning';

/** Shared catalogue, validation and loading for the thinking workshop (Denkwerkstatt). */
export type Option = { id: string; text: string };
export type TaskBase = {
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
export type SingleChoiceTask = TaskBase & {
  contentType: 'single-choice';
  payload: { options: Option[]; correctOptionIds: string[] };
};
export type ShortAnswerTask = TaskBase & {
  contentType: 'short-answer';
  payload: { expectedAnswer: string; acceptedAnswers: string[]; normalization: string[] };
};
export type ThinkingTask = SingleChoiceTask | ShortAnswerTask;

export const THINKING_CATEGORIES = [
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




function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function hasUniqueThinkingOptionIds(value: unknown): value is Option[] {
  if (!Array.isArray(value) || !value.every((option) => isRecord(option) &&
      isNonEmptyString(option.id) && isNonEmptyString(option.text))) return false;
  return new Set(value.map((option) => option.id)).size === value.length;
}

export function isValidThinkingTask(item: unknown, categoryId: string): item is ThinkingTask {
  if (!isRecord(item) || item.status !== 'published' || item.domain !== 'thinking' || item.categoryId !== categoryId) return false;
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

const categoryTaskCache = new Map<string, Promise<ThinkingTask[]>>();

export type ThinkingCategory = (typeof THINKING_CATEGORIES)[number];

/** Published, valid tasks of one thinking category; cached for the app session. */
export function loadPublishedThinkingTasks(category: ThinkingCategory): Promise<ThinkingTask[]> {
  const cached = categoryTaskCache.get(category.path);
  if (cached) return cached;
  const pending = (async () => {
    const response = await fetch(contentUrl(category.path), { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Denkaufgaben konnten nicht geladen werden (${response.status}).`);
    const data: unknown = await response.json();
    if (!Array.isArray(data)) throw new Error('Die Denkaufgaben-Datei hat kein gültiges Listenformat.');
    // Only editorially released content is shown. Drafts, reviewed and retired rows
    // are intentionally ignored; one bad row must not invalidate the entire file.
    return data.filter((item): item is ThinkingTask => isValidThinkingTask(item, category.id));
  })();
  categoryTaskCache.set(category.path, pending);
  pending.catch(() => { if (categoryTaskCache.get(category.path) === pending) categoryTaskCache.delete(category.path); });
  return pending;
}
