import { useEffect } from "react";
import type { WeeklyLog, MonthlyLog, QuarterlyLog } from "@/types/log";
import { groupLog } from "@/components/log/grouping";
import { QuarterBlock } from "@/components/log/QuarterBlock";
import weeklyData from "@/data/log/weekly.json";
import monthlyData from "@/data/log/monthly.json";
import quarterlyData from "@/data/log/quarterly.json";

const weekly = weeklyData as WeeklyLog[];
const monthly = monthlyData as MonthlyLog[];
const quarterly = quarterlyData as QuarterlyLog[];

function useHashScroll() {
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
  }, []);
}

export default function Math4xLogPage() {
  const quarters = groupLog(weekly, monthly, quarterly);
  useHashScroll();

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-3xl px-4 py-12 space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Math4X Log</h1>
          <p className="text-sm text-muted-foreground">
            Math4Xの進捗を週次・月次・四半期で振り返る記録。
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
      </main>
    </div>
  );
}
