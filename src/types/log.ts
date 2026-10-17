export interface GoalRevision {
  text: string;
  note?: string;
}

export type Goal =
  | string
  | {
      text: string;
      score?: number;
      note?: string;
      history?: GoalRevision[];
    };

export interface WeeklyLog {
  weekOf: string;
  wins?: string[];
  reflection?: string[];
  improvement?: string[];
  goals: Goal[];
}
