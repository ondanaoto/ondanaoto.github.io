import type { Goal, WeeklyLog, MonthlyLog, QuarterlyLog } from "@/types/log";
import { currentMonth, currentQuarter, currentWeekWednesday } from "./period";

export type LevelKey = "quarter" | "month" | "week";

export interface LevelBranch {
  key: LevelKey;
  label: string;
  period: string;
  goals: string[];
}

export interface TopicBranch {
  key: string;
  label: string;
  accent: string;
  levels: LevelBranch[];
}

export interface MindMapData {
  weekOf: string;
  month: string;
  quarter: string;
  topics: TopicBranch[];
}

export interface TopicSource {
  key: string;
  label: string;
  accent: string;
  weekly: WeeklyLog[];
  monthly: MonthlyLog[];
  quarterly: QuarterlyLog[];
}

function goalText(g: Goal): string {
  return typeof g === "string" ? g : g.text;
}

function pickGoals<T extends { goals: Goal[] }>(
  entries: T[],
  matches: (e: T) => boolean,
): string[] {
  const entry = entries.find(matches);
  if (!entry) return [];
  return entry.goals.map(goalText);
}

export function buildMindMapData(
  topics: TopicSource[],
  today: Date,
): MindMapData {
  const weekOf = currentWeekWednesday(today);
  const month = currentMonth(today);
  const quarter = currentQuarter(today);

  return {
    weekOf,
    month,
    quarter,
    topics: topics.map((t) => {
      const levels: LevelBranch[] = [
        {
          key: "quarter",
          label: "四半期",
          period: quarter,
          goals: pickGoals(t.quarterly, (e) => e.quarter === quarter),
        },
        {
          key: "month",
          label: "今月",
          period: month,
          goals: pickGoals(t.monthly, (e) => e.month === month),
        },
        {
          key: "week",
          label: "今週",
          period: weekOf,
          goals: pickGoals(t.weekly, (e) => e.weekOf === weekOf),
        },
      ];

      return {
        key: t.key,
        label: t.label,
        accent: t.accent,
        levels,
      };
    }),
  };
}
