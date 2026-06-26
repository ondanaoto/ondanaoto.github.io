import type { WeeklyLog } from "@/types/log";
import {
  FieldBlock,
  GoalList,
  ReviewBlock,
  Disclosure,
  hasAnyReview,
} from "./atoms";

export function WeekBlock({ entry }: { entry: WeeklyLog }) {
  const hasReview = hasAnyReview(entry);

  return (
    <div
      id={entry.weekOf}
      className="border-l-2 border-border pl-4 py-2 space-y-3 scroll-mt-20"
    >
      <Disclosure
        hashId={entry.weekOf}
        hideToggle={!hasReview}
        label={
          <time className="font-mono text-sm font-semibold">
            {entry.weekOf}
          </time>
        }
        alwaysVisible={
          <FieldBlock label="今週の目標">
            <GoalList items={entry.goals} />
          </FieldBlock>
        }
      >
        <ReviewBlock
          label="よかった点"
          work={entry.wins}
          life={entry.lifeWins}
        />
        <ReviewBlock
          label="反省点"
          work={entry.reflection}
          life={entry.lifeReflection}
        />
        <ReviewBlock
          label="改善方法"
          work={entry.improvement}
          life={entry.lifeImprovement}
        />
      </Disclosure>
    </div>
  );
}
