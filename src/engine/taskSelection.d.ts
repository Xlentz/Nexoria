import type { StoredTaskResult } from '../storage/learning';
export function prioritizeLearningTasks<T extends { id: string }>(
  tasks: T[],
  results: StoredTaskResult[],
  getLatestResults: (results: StoredTaskResult[]) => StoredTaskResult[],
): T[];
