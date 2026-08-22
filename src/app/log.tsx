import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router";
import type { WeeklyLog, MonthlyLog, QuarterlyLog } from "@/types/log";
import { groupLog } from "@/components/log/grouping";
import { QuarterBlock } from "@/components/log/QuarterBlock";
import { MindMap } from "@/components/mindmap/MindMap";
import {
  buildMindMapData,
  type TopicSource,
} from "@/components/mindmap/buildData";
import { cn } from "@/lib/utils";
import outputWeekly from "@/data/log/output/weekly.json";
import outputMonthly from "@/data/log/output/monthly.json";
import outputQuarterly from "@/data/log/output/quarterly.json";
import inputWeekly from "@/data/log/input/weekly.json";
import inputMonthly from "@/data/log/input/monthly.json";
import inputQuarterly from "@/data/log/input/quarterly.json";
import lifeWeekly from "@/data/log/life/weekly.json";
import lifeMonthly from "@/data/log/life/monthly.json";
import lifeQuarterly from "@/data/log/life/quarterly.json";

type TopicKey = "output" | "input" | "life";

interface Topic {
  key: TopicKey;
  label: string;
  description: string;
  accent: string;
  weekly: WeeklyLog[];
  monthly: MonthlyLog[];
  quarterly: QuarterlyLog[];
}

const TOPICS: Topic[] = [
  {
    key: "output",
    label: "Output",
    description:
      "アウトプット(開発・発信)の進捗を週次・月次・四半期で振り返る記録。",
    accent: "hsl(173 58% 39%)",
    weekly: outputWeekly as WeeklyLog[],
    monthly: outputMonthly as MonthlyLog[],
    quarterly: outputQuarterly as QuarterlyLog[],
  },
  {
    key: "input",
    label: "Input",
    description: "インプット(学習)の進捗を週次・月次・四半期で振り返る記録。",
    accent: "hsl(280 65% 55%)",
    weekly: inputWeekly as WeeklyLog[],
    monthly: inputMonthly as MonthlyLog[],
    quarterly: inputQuarterly as QuarterlyLog[],
  },
  {
    key: "life",
    label: "Life",
    description: "生活・健康・人間関係を週次・月次・四半期で振り返る記録。",
    accent: "hsl(27 87% 55%)",
    weekly: lifeWeekly as WeeklyLog[],
    monthly: lifeMonthly as MonthlyLog[],
    quarterly: lifeQuarterly as QuarterlyLog[],
  },
];

const MINDMAP_SOURCES: TopicSource[] = TOPICS.map((t) => ({
  key: t.key,
  label: t.label,
  accent: t.accent,
  weekly: t.weekly,
  monthly: t.monthly,
  quarterly: t.quarterly,
}));

const DEFAULT_TOPIC: TopicKey = "output";

function isTopicKey(value: string | null): value is TopicKey {
  return TOPICS.some((t) => t.key === value);
}

function useHashScroll(deps: unknown[]) {
  useEffect(() => {
    const raw = window.location.hash.slice(1);
    if (!raw) return;
    const hash = decodeURIComponent(raw);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("log-block-flash");
        setTimeout(() => el.classList.remove("log-block-flash"), 1700);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export default function LogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const raw = searchParams.get("topic");
  const activeKey: TopicKey = isTopicKey(raw) ? raw : DEFAULT_TOPIC;
  const active = TOPICS.find((t) => t.key === activeKey)!;

  const quarters = groupLog(active.weekly, active.monthly, active.quarterly);
  const mindmapData = useMemo(
    () => buildMindMapData(MINDMAP_SOURCES, new Date()),
    [],
  );
  useHashScroll([activeKey]);

  const selectTopic = (key: TopicKey) => {
    const next = new URLSearchParams(searchParams);
    if (key === DEFAULT_TOPIC) {
      next.delete("topic");
    } else {
      next.set("topic", key);
    }
    setSearchParams(next);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-6xl px-4 py-12 space-y-10">
        <section aria-labelledby="mindmap-heading" className="space-y-3">
          <div className="mx-auto max-w-3xl space-y-1 lg:max-w-none">
            <h1
              id="mindmap-heading"
              className="text-2xl font-bold tracking-tight"
            >
              今週やるべきこと
            </h1>
            <p className="text-sm text-muted-foreground">
              3トピック(Output / Input /
              Life)ごとの四半期・月・週の目標を一望する。
            </p>
          </div>
          <MindMap data={mindmapData} />
        </section>

        <div className="mx-auto max-w-3xl space-y-8">
          <header className="space-y-3 border-t pt-8">
            <h2 className="text-2xl font-bold tracking-tight">Log</h2>
            <nav
              role="tablist"
              aria-label="Log topic"
              className="flex flex-wrap gap-1"
            >
              {TOPICS.map((t) => {
                const isActive = t.key === activeKey;
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectTopic(t.key)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition-colors",
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t.label}
                  </button>
                );
              })}
            </nav>
            <p className="text-sm text-muted-foreground">
              {active.description}
            </p>
          </header>

          {quarters.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">
              まだ振り返りが書かれていません。
            </p>
          ) : (
            <div className="space-y-8">
              {quarters.map((q) => (
                <QuarterBlock key={q.key} node={q} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
