import { Fragment } from "react";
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
    <div className="space-y-3">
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
            <div className="hiit-bar h-8">
              {mod.segments.map((seg, si) => {
                const widthPercent =
                  mod.totalDuration > 0
                    ? (seg.duration / mod.totalDuration) * 100
                    : 0;
                return (
                  <div
                    key={si}
                    className="h-full"
                    style={{
                      width: `${widthPercent}%`,
                      background:
                        seg.type === "work"
                          ? "var(--hiit-work)"
                          : "var(--hiit-rest)",
                    }}
                  />
                );
              })}
              {(isCompleted || isCurrent) && (
                <div
                  className="hiit-done"
                  style={{
                    width: isCompleted ? "100%" : `${progressPercent}%`,
                  }}
                />
              )}
              {isCurrent && (
                <div
                  className="hiit-cursor"
                  style={{ left: `${progressPercent}%` }}
                />
              )}
            </div>
            {showBreak && (
              <div
                className="hiit-bar hiit-bar-break h-5"
                style={{
                  width:
                    mod.totalDuration > 0
                      ? `${Math.min((params.moduleRest / mod.totalDuration) * 100, 100)}%`
                      : "100%",
                  background: "var(--hiit-break)",
                }}
              >
                {(isBreakActive || isBreakCompleted) && (
                  <div
                    className="hiit-done"
                    style={{
                      width: isBreakCompleted ? "100%" : `${breakPercent}%`,
                    }}
                  />
                )}
                {isBreakActive && (
                  <div
                    className="hiit-cursor"
                    style={{ left: `${breakPercent}%` }}
                  />
                )}
              </div>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
