export type Goal = string | { text: string; score?: number; note?: string };

export interface WeeklyLog {
  weekOf: string;
  wins?: string[];
  reflection?: string[];
  improvement?: string[];
  goals: Goal[];
}

export interface MonthlyLog {
  month: string;
  wins?: string[];
  reflection?: string[];
  improvement?: string[];
  goals: Goal[];
}

export interface QuarterlyLog {
  quarter: string;
  wins?: string[];
  reflection?: string[];
  improvement?: string[];
  goals: Goal[];
}
