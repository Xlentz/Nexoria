export interface AgeRangedTask { ageRange: { min: number; max?: number | null } }
/** Null disables filtering; otherwise the task's inclusive age range must contain the age. */
export declare function filterTasksByAge<T extends AgeRangedTask>(tasks: T[], age: number | null): T[];
