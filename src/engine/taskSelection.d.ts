import type { StoredTaskResult } from '../storage/learning';
export function prioritizeLearningTasks<T extends { id: string }>(
  tasks: T[],
  results: StoredTaskResult[],
  getLatestResults: (results: StoredTaskResult[]) => StoredTaskResult[],
): T[];

export function getOpenKnowledgeFailureCount(
  results: StoredTaskResult[],
  getLatestResults: (results: StoredTaskResult[]) => StoredTaskResult[],
  publishedTaskIds?: ReadonlySet<string> | null,
): number;
export function getLatestResultsForCompetence(
  results: StoredTaskResult[],
  competenceId: string,
  getLatestResults: (results: StoredTaskResult[]) => StoredTaskResult[],
): StoredTaskResult[];
