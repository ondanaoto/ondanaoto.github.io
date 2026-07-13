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
  const showReview = !!entry && hasAnyReview(entry);
  const hasChildren = node.months.length > 0;
  const hideToggle = !showReview && !hasChildren && !!entry;

  return (
    <div
      id={node.key}
      className="rounded-xl border-2 bg-background p-6 space-y-4 scroll-mt-20"
    >
      <Disclosure
        hashId={node.key}
        hideToggle={hideToggle}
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
        {hasChildren && (
          <div className="space-y-4">
            {node.months.map((m) => (
              <MonthBlock key={m.key} node={m} />
            ))}
          </div>
        )}
        {showReview ? (
          <>
            <ReviewBlock label="よかった点" items={entry!.wins} />
            <ReviewBlock label="反省点" items={entry!.reflection} />
            <ReviewBlock label="改善方法" items={entry!.improvement} />
          </>
        ) : !entry ? (
          <p className="text-xs italic text-muted-foreground">
            (この四半期の振り返りはまだ書かれていません)
          </p>
        ) : null}
      </Disclosure>
    </div>
  );
}
