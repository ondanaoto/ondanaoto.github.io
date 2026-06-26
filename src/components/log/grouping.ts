import type { WeeklyLog, MonthlyLog, QuarterlyLog } from "@/types/log";

export interface MonthNode {
  key: string;
  entry: MonthlyLog | null;
  weeks: WeeklyLog[];
}

export interface QuarterNode {
  key: string;
  entry: QuarterlyLog | null;
  months: MonthNode[];
}

export function weekToMonth(weekOf: string): string {
  return weekOf.slice(0, 7);
}

const SEASON_BY_MONTH: Record<number, string> = {
  1: "Winter",
  2: "Winter",
  3: "Winter",
  4: "Spring",
  5: "Spring",
  6: "Spring",
  7: "Summer",
  8: "Summer",
  9: "Summer",
  10: "Autumn",
  11: "Autumn",
  12: "Autumn",
};

const SEASON_ORDER: Record<string, number> = {
  Winter: 0,
  Spring: 1,
  Summer: 2,
  Autumn: 3,
};

export function monthToQuarter(month: string): string {
  const [year, m] = month.split("-");
  return `${year}-${SEASON_BY_MONTH[parseInt(m, 10)]}`;
}

function quarterSortKey(quarter: string): string {
  const [year, season] = quarter.split("-");
  const order = SEASON_ORDER[season] ?? 0;
  return `${year}-${order}`;
}

export function groupLog(
  weeks: WeeklyLog[],
  months: MonthlyLog[],
  quarters: QuarterlyLog[],
): QuarterNode[] {
  const monthKeys = new Set<string>();
  months.forEach((m) => monthKeys.add(m.month));
  weeks.forEach((w) => monthKeys.add(weekToMonth(w.weekOf)));

  const quarterKeys = new Set<string>();
  quarters.forEach((q) => quarterKeys.add(q.quarter));
  monthKeys.forEach((m) => quarterKeys.add(monthToQuarter(m)));

  const monthByKey = new Map(months.map((m) => [m.month, m]));
  const quarterByKey = new Map(quarters.map((q) => [q.quarter, q]));

  const monthNodes: MonthNode[] = Array.from(monthKeys).map((key) => ({
    key,
    entry: monthByKey.get(key) ?? null,
    weeks: weeks
      .filter((w) => weekToMonth(w.weekOf) === key)
      .sort((a, b) => b.weekOf.localeCompare(a.weekOf)),
  }));

  return Array.from(quarterKeys)
    .map((qKey) => ({
      key: qKey,
      entry: quarterByKey.get(qKey) ?? null,
      months: monthNodes
        .filter((m) => monthToQuarter(m.key) === qKey)
        .sort((a, b) => b.key.localeCompare(a.key)),
    }))
    .sort((a, b) => quarterSortKey(b.key).localeCompare(quarterSortKey(a.key)));
}
