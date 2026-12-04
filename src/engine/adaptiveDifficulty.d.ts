import type { DifficultyPreference } from '../types';
import type { DifficultyLevel, StoredTaskResult } from '../storage/learning';
export declare const PILOT_COMPETENCE_ID: string;
export declare const DIFFICULTY_LEVELS: DifficultyLevel[];
export declare const PERFORMANCE_MODEL_VERSION: 2;
export interface AdaptiveDecision { difficulty: DifficultyLevel; reason: 'insufficient-data'|'promote'|'hold'|'demote'|'temporary-relief'|'invalid-level-fallback'; sampleSize: number; average: number|null; adjustmentResultId: string|null; }
export declare function decideAdaptiveDifficulty(current: DifficultyLevel, allResults: StoredTaskResult[], topicId: string, lastAdjustmentResultId?: string|null): AdaptiveDecision;
export declare function preferredDifficulty(preference: DifficultyPreference, adaptive: DifficultyLevel): DifficultyLevel;
export declare function orderTasksByDifficulty<T extends {difficulty:DifficultyLevel}>(tasks:T[],target:DifficultyLevel):T[];
export declare function orderTasksForPreference<T extends {difficulty:DifficultyLevel}>(tasks:T[],preference:DifficultyPreference,adaptive:DifficultyLevel,recentSelectionCount?:number):T[];
export declare function orderTasksByTopicPreference<T extends {difficulty:DifficultyLevel;topicId:string}>(tasks:T[],preference:DifficultyPreference,topicLevels:Record<string,DifficultyLevel>,recentSelectionCount?:number):T[];
