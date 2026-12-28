import { formatYearMonth, type Period } from "@/lib/period";

const EDGE_PCT = 0.5;

interface TimelineBarProps {
  labels: string[];
  periods: Period[];
  time: number;
  active: number;
  highlighted: number | null;
  onSelect: (index: number) => void;
  onHighlight: (index: number | null) => void;
}

export default function TimelineBar({
  labels,
  periods,
  time,
  active,
  highlighted,
  onSelect,
  onHighlight,
}: TimelineBarProps) {
  const axisStart = Math.floor(Math.min(...periods.map((p) => p.start)));
  const axisEnd = Math.ceil(Math.max(...periods.map((p) => p.end)));
  const span = axisEnd - axisStart;
  const x = (t: number) => ((axisEnd - t) / span) * 100;
  const years = Array.from({ length: span }, (_, i) => axisStart + i);

  return (
    <div className="mb-5 select-none">
      <div className="relative h-8" aria-hidden="true">
        <span
          className="timeline-now"
          style={{ left: `clamp(2rem, ${x(time)}%, calc(100% - 2rem))` }}
        >
          {formatYearMonth(time)}
        </span>
      </div>
      <div role="group" aria-label="経歴の年表" className="timeline-bar">
        {periods.map((p, i) => (
          <button
            key={labels[i]}
            type="button"
            className="timeline-segment"
            aria-label={labels[i]}
            aria-current={i === active ? "true" : undefined}
            data-linked={i === highlighted || undefined}
            style={{
              left: `${x(p.end)}%`,
              width: `${((p.end - p.start) / span) * 100}%`,
              borderLeftWidth: x(p.end) < EDGE_PCT ? 0 : undefined,
            }}
            onClick={() => onSelect(i)}
            onMouseEnter={() => onHighlight(i)}
            onMouseLeave={() => onHighlight(null)}
            onFocus={() => onHighlight(i)}
            onBlur={() => onHighlight(null)}
          />
        ))}
        <span
          className="timeline-cursor"
          style={{ left: `${x(time)}%` }}
          aria-hidden="true"
        />
      </div>
      <div className="relative h-6" aria-hidden="true">
        {[...years, axisEnd].map((y) => (
          <span
            key={`tick-${y}`}
            className="timeline-tick"
            style={{ left: `${x(y)}%` }}
          />
        ))}
        {years.map((y) => (
          <span
            key={y}
            className={
              y % 2 === 0 ? "timeline-year" : "timeline-year max-md:hidden"
            }
            style={{ left: `${x(y + 0.5)}%` }}
          >
            {y}
          </span>
        ))}
      </div>
    </div>
  );
}
