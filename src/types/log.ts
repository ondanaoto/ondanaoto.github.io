export type Goal = string | { text: string; score?: number; note?: string };

export interface WeeklyLog {
  weekOf: string;
  wins?: string[];
  lifeWins?: string[];
  reflection?: string[];
  lifeReflection?: string[];
  improvement?: string[];
  lifeImprovement?: string[];
  goals: Goal[];
}

export interface MonthlyLog {
  month: string;
  wins?: string[];
  lifeWins?: string[];
  reflection?: string[];
  lifeReflection?: string[];
  improvement?: string[];
  lifeImprovement?: string[];
  goals: Goal[];
}

export interface QuarterlyLog {
  quarter: string;
  wins?: string[];
  lifeWins?: string[];
  reflection?: string[];
  lifeReflection?: string[];
  improvement?: string[];
  lifeImprovement?: string[];
  goals: Goal[];
}
