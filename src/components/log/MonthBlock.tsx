import type { MonthNode } from "./grouping";
import { WeekBlock } from "./WeekBlock";
import {
  FieldBlock,
  GoalList,
  ReviewBlock,
  Disclosure,
  hasAnyReview,
} from "./atoms";

export function MonthBlock({ node }: { node: MonthNode }) {
  const entry = node.entry;
  const hasContent = !!entry || node.weeks.length > 0;
  const showReview = !!entry && hasAnyReview(entry);

  return (
    <div
      id={node.key}
      className="rounded-lg border bg-card/40 p-4 space-y-3 scroll-mt-20"
    >
      {hasContent ? (
        <Disclosure
          hashId={node.key}
          label={
            <h4 className="font-mono text-base font-semibold">{node.key}</h4>
          }
          alwaysVisible={
            entry && entry.goals.length > 0 ? (
              <FieldBlock label="今月の目標">
                <GoalList items={entry.goals} />
              </FieldBlock>
            ) : null
          }
        >
          {node.weeks.length > 0 && (
            <div className="space-y-3">
              {node.weeks.map((w) => (
                <WeekBlock key={w.weekOf} entry={w} />
              ))}
            </div>
          )}
          {showReview ? (
            <>
              <ReviewBlock
                label="よかった点"
                work={entry!.wins}
                life={entry!.lifeWins}
              />
              <ReviewBlock
                label="反省点"
                work={entry!.reflection}
                life={entry!.lifeReflection}
              />
              <ReviewBlock
                label="改善方法"
                work={entry!.improvement}
                life={entry!.lifeImprovement}
              />
            </>
          ) : !entry ? (
            <p className="text-xs italic text-muted-foreground">
              (この月の振り返りはまだ書かれていません)
            </p>
          ) : null}
        </Disclosure>
      ) : (
        <div className="flex items-center flex-wrap gap-2">
          <h4 className="font-mono text-base font-semibold">{node.key}</h4>
        </div>
      )}
    </div>
  );
}
