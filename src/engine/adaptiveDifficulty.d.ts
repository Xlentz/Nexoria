import type { DifficultyPreference } from '../types';
import type { DifficultyLevel, StoredTaskResult } from '../storage/learning';
export declare const PILOT_COMPETENCE_ID: string;
export declare const DIFFICULTY_LEVELS: DifficultyLevel[];
export interface AdaptiveDecision {
  difficulty: DifficultyLevel;
  reason: 'insufficient-data' | 'promote' | 'hold' | 'demote' | 'temporary-relief';
  sampleSize: number;
  average: number | null;
}
export declare function decideAdaptiveDifficulty(current: DifficultyLevel, recentResults: StoredTaskResult[]): AdaptiveDecision;
export declare function preferredDifficulty(preference: DifficultyPreference, adaptive: DifficultyLevel): DifficultyLevel;
export declare function orderTasksByDifficulty<T extends { difficulty: DifficultyLevel }>(tasks: T[], target: DifficultyLevel): T[];
