import type { DifficultyLevel } from '../storage/learning';
export declare const DIFFICULTY_LEVELS: DifficultyLevel[];
export declare function orderTasksByDifficulty<T extends {difficulty:DifficultyLevel}>(tasks:T[],target?:DifficultyLevel):T[];
export declare function orderTasksByTopicPreference<T extends {difficulty:DifficultyLevel;topicId?:string}>(tasks:T[],preference?:DifficultyLevel):T[];
