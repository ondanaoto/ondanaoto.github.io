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
  return periods.map((p) => (p.start + p.end) / 2);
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

export function positionAt(stops: number[], x: number, tolerance = 0): number {
  const near = stops.findIndex((stop) => Math.abs(x - stop) <= tolerance);
  if (near >= 0) return near;
  if (stops.length === 0 || x <= stops[0]) return 0;
  for (let i = 1; i < stops.length; i++) {
    if (x <= stops[i]) {
      const span = stops[i] - stops[i - 1];
      return span > 0 ? i - 1 + (x - stops[i - 1]) / span : i;
    }
  }
  return stops.length - 1;
}
