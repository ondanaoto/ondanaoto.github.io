import { useLayoutEffect, useRef, useState } from "react";
import type { LevelBranch, MindMapData, TopicBranch } from "./buildData";

const LEVEL_BADGE: Record<LevelBranch["key"], string> = {
  quarter: "Q",
  month: "M",
  week: "W",
};

function TopicPill({ topic }: { topic: TopicBranch }) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full border-2 bg-card px-3 py-1.5 shadow-sm"
      style={{ borderColor: topic.accent }}
    >
      <span
        className="inline-block size-2 rounded-full"
        style={{ backgroundColor: topic.accent }}
        aria-hidden
      />
      <span className="text-sm font-semibold tracking-tight">
        {topic.label}
      </span>
    </div>
  );
}

function PeriodCell({
  level,
  accent,
  isFirst,
}: {
  level: LevelBranch;
  accent: string;
  isFirst: boolean;
}) {
  const empty = level.goals.length === 0;
  return (
    <div
      className="relative rounded-md border bg-card p-2 shadow-sm"
      style={{
        borderColor: empty ? undefined : accent,
        borderStyle: empty ? "dashed" : undefined,
      }}
    >
      {!isFirst && (
        <span
          className="absolute right-full top-1/2 h-px w-4"
          style={{ backgroundColor: accent }}
          aria-hidden
        />
      )}
      <div className="mb-1 flex items-baseline gap-1.5">
        <span
          className="inline-flex items-center justify-center rounded-sm px-1 text-[10px] font-mono font-semibold tabular-nums"
          style={{ backgroundColor: `${accent}20`, color: accent }}
        >
          {LEVEL_BADGE[level.key]}
        </span>
        <span className="text-[10px] font-mono text-muted-foreground">
          {level.period}
        </span>
      </div>
      {empty ? (
        <p className="text-[11px] italic text-muted-foreground">(未設定)</p>
      ) : (
        <ul className="space-y-1">
          {level.goals.map((g, i) => (
            <li
              key={i}
              className="flex gap-1 text-[11px] leading-snug text-foreground"
            >
              <span className="text-muted-foreground select-none">・</span>
              <span className="break-words">{g}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function TopicRow({
  topic,
  pillRef,
}: {
  topic: TopicBranch;
  pillRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div className="grid grid-cols-[minmax(120px,auto)_1fr_1fr_1fr] items-center gap-x-4">
      <div ref={pillRef}>
        <TopicPill topic={topic} />
      </div>
      {topic.levels.map((lv, i) => (
        <PeriodCell
          key={lv.key}
          level={lv}
          accent={topic.accent}
          isFirst={i === 0}
        />
      ))}
    </div>
  );
}

function CenterNode({ weekOf }: { weekOf: string }) {
  return (
    <div className="flex flex-col items-center gap-0.5 rounded-full border-2 border-foreground bg-background px-5 py-3 shadow-md">
      <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        This Week
      </span>
      <span className="text-sm font-mono font-semibold tabular-nums">
        {weekOf}
      </span>
    </div>
  );
}

interface Endpoints {
  start: { x: number; y: number };
  ends: { x: number; y: number }[];
}

function useConnectorEndpoints(
  containerRef: React.RefObject<HTMLDivElement | null>,
  centerRef: React.RefObject<HTMLDivElement | null>,
  pillRefs: React.RefObject<(HTMLDivElement | null)[]>,
  pillCount: number,
): Endpoints | null {
  const [endpoints, setEndpoints] = useState<Endpoints | null>(null);

  useLayoutEffect(() => {
    const compute = () => {
      const container = containerRef.current;
      const center = centerRef.current;
      const pills = pillRefs.current;
      if (!container || !center || !pills) return;

      const box = container.getBoundingClientRect();
      const centerBox = center.getBoundingClientRect();
      const start = {
        x: centerBox.right - box.left,
        y: centerBox.top + centerBox.height / 2 - box.top,
      };
      const ends = pills.slice(0, pillCount).map((el) => {
        if (!el) return { x: start.x, y: start.y };
        const r = el.getBoundingClientRect();
        return {
          x: r.left - box.left,
          y: r.top + r.height / 2 - box.top,
        };
      });
      setEndpoints({ start, ends });
    };

    compute();

    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(compute);
    ro.observe(container);
    const pills = pillRefs.current;
    pills?.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, [containerRef, centerRef, pillRefs, pillCount]);

  return endpoints;
}

function connectorPath(
  start: { x: number; y: number },
  end: { x: number; y: number },
): string {
  const mx = (start.x + end.x) / 2;
  return `M ${start.x} ${start.y} C ${mx} ${start.y}, ${mx} ${end.y}, ${end.x} ${end.y}`;
}

function ChainLayout({ data }: { data: MindMapData }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const endpoints = useConnectorEndpoints(
    containerRef,
    centerRef,
    pillRefs,
    data.topics.length,
  );

  return (
    <div
      ref={containerRef}
      className="relative flex items-center gap-8 md:gap-10"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        {endpoints?.ends.map((end, i) => (
          <path
            key={data.topics[i].key}
            d={connectorPath(endpoints.start, end)}
            fill="none"
            stroke={data.topics[i].accent}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.75}
          />
        ))}
      </svg>

      <div ref={centerRef} className="shrink-0">
        <CenterNode weekOf={data.weekOf} />
      </div>

      <div className="flex-1 space-y-4">
        {data.topics.map((t, i) => (
          <TopicRow
            key={t.key}
            topic={t}
            pillRef={(el) => {
              pillRefs.current[i] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

function StackedLayout({ data }: { data: MindMapData }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="inline-block h-px flex-1 bg-border" />
        <span className="rounded-full border-2 border-foreground bg-background px-3 py-1 text-xs font-mono font-semibold tabular-nums">
          {data.weekOf}
        </span>
        <span className="inline-block h-px flex-1 bg-border" />
      </div>
      <div className="space-y-3">
        {data.topics.map((t) => (
          <div
            key={t.key}
            className="rounded-lg border-l-4 bg-card p-3"
            style={{ borderLeftColor: t.accent }}
          >
            <div className="mb-2 flex items-center gap-2">
              <span
                className="inline-block size-2 rounded-full"
                style={{ backgroundColor: t.accent }}
                aria-hidden
              />
              <h3 className="text-sm font-semibold">{t.label}</h3>
            </div>
            <div className="space-y-2">
              {t.levels.map((lv) => (
                <PeriodCell key={lv.key} level={lv} accent={t.accent} isFirst />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MindMap({ data }: { data: MindMapData }) {
  const allEmpty = data.topics.every((t) =>
    t.levels.every((l) => l.goals.length === 0),
  );
  if (allEmpty) {
    return (
      <p className="text-sm italic text-muted-foreground">
        今週の目標はまだ設定されていません。
      </p>
    );
  }
  return (
    <>
      <div className="hidden lg:block">
        <ChainLayout data={data} />
      </div>
      <div className="lg:hidden">
        <StackedLayout data={data} />
      </div>
    </>
  );
}
