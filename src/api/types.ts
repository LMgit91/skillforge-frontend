export type User = { id: string; email: string }
export type Skill = { id: string; title: string; description?: string; progress: number }
export type ProgressLog = { id: string; skillId: string; note?: string; percent: number; createdAt: string }