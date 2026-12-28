export interface Period {
  start: number;
  end: number;
}

function yearMonth(text: string): { year: number; month: number } {
  const m = text.trim().match(/^(\d{4})\.(\d{1,2})$/);
  if (!m) throw new Error(`Unrecognized year.month: "${text}"`);
  return { year: Number(m[1]), month: Number(m[2]) };
}

export function toYearFraction(date: Date): number {
  return date.getFullYear() + date.getMonth() / 12;
}

export function parsePeriod(text: string, now: Date): Period {
  const [from, to = ""] = text.split("~");
  const s = yearMonth(from);
  const start = s.year + (s.month - 1) / 12;
  if (to.trim() === "") return { start, end: toYearFraction(now) + 1 / 12 };
  const e = yearMonth(to);
  return { start, end: e.year + e.month / 12 };
}

export function formatYearMonth(t: number): string {
  const totalMonths = Math.floor(t * 12 + 1e-6);
  const year = Math.floor(totalMonths / 12);
  const month = (totalMonths % 12) + 1;
  return `${year}.${String(month).padStart(2, "0")}`;
}

export function anchorTimes(periods: Period[]): number[] {
  const last = periods.length - 1;
  return periods.map((p, i) => {
    if (i === 0) return p.end - 1e-6;
    if (i === last) return p.start;
    return (p.start + p.end) / 2;
  });
}

export function timeAtPosition(anchors: number[], position: number): number {
  const last = anchors.length - 1;
  const f = Math.min(Math.max(position, 0), last);
  const i = Math.floor(f);
  if (i >= last) return anchors[last];
  const frac = f - i;
  return anchors[i] + (anchors[i + 1] - anchors[i]) * frac;
}

export function periodIndexAt(periods: Period[], t: number): number {
  const i = periods.findIndex((p) => t >= p.start && t < p.end);
  if (i !== -1) return i;
  let best = 0;
  periods.forEach((p, j) => {
    const d = Math.min(Math.abs(t - p.start), Math.abs(t - p.end));
    const b = periods[best];
    if (d < Math.min(Math.abs(t - b.start), Math.abs(t - b.end))) best = j;
  });
  return best;
}
