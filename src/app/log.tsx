import type { WeeklyLog } from "@/types/log";
import { WeekBlock } from "@/components/log/WeekBlock";
import { FieldBlock, GoalList } from "@/components/log/atoms";
import weeklyData from "@/data/log/weekly.json";

const WEEKS: WeeklyLog[] = (weeklyData as WeeklyLog[])
  .slice()
  .sort((a, b) => b.weekOf.localeCompare(a.weekOf));

export default function LogPage() {
  const [latest, ...past] = WEEKS;

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-3xl px-4 py-12 space-y-10">
        <section className="space-y-4">
          <header className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">今週の目標</h1>
            <p className="text-sm text-muted-foreground">
              毎週3つ程度の目標を立てて取り組む。
            </p>
          </header>
          {latest ? (
            <div className="border-l-2 border-foreground pl-4 py-2 space-y-3">
              <time className="font-mono text-sm font-semibold">
                {latest.weekOf}
              </time>
              <FieldBlock label="今週の目標">
                <GoalList items={latest.goals} />
              </FieldBlock>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">
              まだ目標が設定されていません。
            </p>
          )}
        </section>

        <section className="space-y-4 border-t pt-8">
          <h2 className="text-2xl font-bold tracking-tight">過去の週次ログ</h2>
          {past.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">
              過去のログはありません。
            </p>
          ) : (
            <div className="space-y-2">
              {past.map((w) => (
                <WeekBlock key={w.weekOf} entry={w} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
