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

export function monthToQuarter(month: string): string {
  const [year, m] = month.split("-");
  const q = Math.ceil(parseInt(m, 10) / 3);
  return `${year}-Q${q}`;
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
    .sort((a, b) => b.key.localeCompare(a.key));
}
