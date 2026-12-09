export function shuffleArray<T>(items: T[], random?: () => number): T[];
export function shuffleAwayFromSolution<T extends { id: string }>(items: T[], solutionIds: string[], random?: () => number): T[];
