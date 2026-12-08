export type ThinkingTaskOrderItem = { difficulty: 'easy' | 'medium' | 'hard' };
export function orderThinkingTasks<T extends ThinkingTaskOrderItem>(tasks: readonly T[]): T[];
