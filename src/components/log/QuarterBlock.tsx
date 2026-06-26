import type { QuarterNode } from "./grouping";
import { MonthBlock } from "./MonthBlock";
import {
  FieldBlock,
  GoalList,
  ReviewBlock,
  Disclosure,
  hasAnyReview,
} from "./atoms";

export function QuarterBlock({ node }: { node: QuarterNode }) {
  const entry = node.entry;
  const hasContent = !!entry || node.months.length > 0;
  const showReview = !!entry && hasAnyReview(entry);

  return (
    <div
      id={node.key}
      className="rounded-xl border-2 bg-background p-6 space-y-4 scroll-mt-20"
    >
      {hasContent ? (
        <Disclosure
          hashId={node.key}
          label={
            <h3 className="font-mono text-xl font-bold tracking-tight">
              {node.key}
            </h3>
          }
          alwaysVisible={
            entry && entry.goals.length > 0 ? (
              <FieldBlock label="目標">
                <GoalList items={entry.goals} />
              </FieldBlock>
            ) : null
          }
        >
          {node.months.length > 0 && (
            <div className="space-y-4">
              {node.months.map((m) => (
                <MonthBlock key={m.key} node={m} />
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
              (この四半期の振り返りはまだ書かれていません)
            </p>
          ) : null}
        </Disclosure>
      ) : (
        <div className="flex items-center flex-wrap gap-2">
          <h3 className="font-mono text-xl font-bold tracking-tight">
            {node.key}
          </h3>
        </div>
      )}
    </div>
  );
}
