import { Fragment } from "react";
import { cn } from "@/lib/utils";
import type { HiitPhase } from "@/types";
import type { HiitParams } from "@/lib/hiit-storage";

interface PhaseSegment {
  type: "work" | "workRest";
  duration: number;
}

interface ModuleBar {
  segments: PhaseSegment[];
  totalDuration: number;
}

function buildModules(params: HiitParams): ModuleBar[] {
  const modules: ModuleBar[] = [];
  for (let m = 0; m < params.moduleRepeat; m++) {
    const segments: PhaseSegment[] = [];
    for (let w = 0; w < params.workRepeat; w++) {
      segments.push({ type: "work", duration: params.work });
      if (w < params.workRepeat - 1 && params.workRest > 0) {
        segments.push({ type: "workRest", duration: params.workRest });
      }
    }
    const totalDuration = segments.reduce((sum, s) => sum + s.duration, 0);
    modules.push({ segments, totalDuration });
  }
  return modules;
}

interface ProgressBarsProps {
  params: HiitParams;
  currentModuleIndex?: number;
  currentPhase?: HiitPhase;
  elapsedInModule?: number;
  elapsedInBreak?: number;
  running?: boolean;
}

export function ProgressBars({
  params,
  currentModuleIndex,
  currentPhase,
  elapsedInModule,
  elapsedInBreak,
  running,
}: ProgressBarsProps) {
  const modules = buildModules(params);
  const hasBreak = params.moduleRest > 0 && params.moduleRepeat > 1;

  return (
    <div className="space-y-2">
      {modules.map((mod, mi) => {
        const isCompleted =
          running &&
          currentModuleIndex !== undefined &&
          (mi < currentModuleIndex ||
            (mi === currentModuleIndex && currentPhase === "moduleRest"));
        const isCurrent =
          running &&
          currentModuleIndex !== undefined &&
          mi === currentModuleIndex &&
          currentPhase !== "moduleRest" &&
          currentPhase !== "initialDelay";

        const progressPercent =
          isCurrent && elapsedInModule !== undefined && mod.totalDuration > 0
            ? Math.min((elapsedInModule / mod.totalDuration) * 100, 100)
            : 0;

        const showBreak = hasBreak && mi < params.moduleRepeat - 1;
        const isBreakActive =
          running &&
          currentModuleIndex !== undefined &&
          mi === currentModuleIndex &&
          currentPhase === "moduleRest";
        const isBreakCompleted =
          running &&
          currentModuleIndex !== undefined &&
          mi < currentModuleIndex;
        const breakPercent =
          isBreakActive && elapsedInBreak !== undefined && params.moduleRest > 0
            ? Math.min((elapsedInBreak / params.moduleRest) * 100, 100)
            : 0;

        return (
          <Fragment key={mi}>
            {/* Module bar */}
            <div className="relative flex h-7 rounded-md overflow-hidden border">
              {mod.segments.map((seg, si) => {
                const widthPercent =
                  mod.totalDuration > 0
                    ? (seg.duration / mod.totalDuration) * 100
                    : 0;
                return (
                  <div
                    key={si}
                    className={cn(
                      "h-full",
                      seg.type === "work"
                        ? "bg-rose-400/80 dark:bg-rose-500/60"
                        : "bg-sky-300/70 dark:bg-sky-500/50",
                    )}
                    style={{ width: `${widthPercent}%` }}
                  />
                );
              })}
              {(isCompleted || isCurrent) && (
                <div
                  className="absolute inset-0 bg-foreground/30 dark:bg-foreground/40"
                  style={{
                    width: isCompleted ? "100%" : `${progressPercent}%`,
                  }}
                />
              )}
              {isCurrent && (
                <div
                  className="absolute top-0 bottom-0 w-1 bg-foreground shadow-sm shadow-foreground/50"
                  style={{ left: `${progressPercent}%` }}
                />
              )}
            </div>
            {/* Break bar */}
            {showBreak && (
              <div className="relative flex h-4 overflow-hidden">
                <div
                  className="relative h-full rounded-md overflow-hidden border border-dashed"
                  style={{
                    width:
                      mod.totalDuration > 0
                        ? `${(params.moduleRest / mod.totalDuration) * 100}%`
                        : "100%",
                  }}
                >
                  <div className="h-full w-full bg-violet-300/70 dark:bg-violet-500/50" />
                  {(isBreakActive || isBreakCompleted) && (
                    <div
                      className="absolute inset-0 bg-foreground/30 dark:bg-foreground/40"
                      style={{
                        width: isBreakCompleted ? "100%" : `${breakPercent}%`,
                      }}
                    />
                  )}
                  {isBreakActive && (
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-foreground shadow-sm shadow-foreground/50"
                      style={{ left: `${breakPercent}%` }}
                    />
                  )}
                </div>
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
