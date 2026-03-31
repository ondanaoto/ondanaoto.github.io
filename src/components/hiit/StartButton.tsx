import { Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { HiitPhase } from "@/types";

const phaseLabels: Record<HiitPhase, string> = {
  initialDelay: "Ready",
  work: "Work",
  workRest: "Rest",
  moduleRest: "Break",
  finished: "Done",
};

const phaseColors: Record<HiitPhase, string> = {
  initialDelay: "bg-muted text-foreground",
  work: "bg-rose-400/80 text-white dark:bg-rose-500/60",
  workRest: "bg-sky-300/80 text-white dark:bg-sky-500/60",
  moduleRest: "bg-violet-300/80 text-white dark:bg-violet-500/60",
  finished: "bg-muted",
};

function formatTime(seconds: number): string {
  const s = Math.ceil(seconds);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return m > 0 ? `${m}:${sec.toString().padStart(2, "0")}` : `${sec}`;
}

interface StartButtonProps {
  running: boolean;
  currentPhase: HiitPhase;
  phaseRemaining: number;
  onStart: () => void;
  onAbort: () => void;
}

export function StartButton({
  running,
  currentPhase,
  phaseRemaining,
  onStart,
  onAbort,
}: StartButtonProps) {
  if (!running) {
    return (
      <div className="flex justify-center">
        <button
          onClick={onStart}
          className="flex items-center justify-center size-28 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
        >
          <Play className="size-10 ml-1" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <Badge
        className={cn(
          "text-sm px-3 py-1 pointer-events-none",
          phaseColors[currentPhase],
        )}
      >
        {phaseLabels[currentPhase]}
      </Badge>
      <div className="text-[12rem] leading-none font-mono font-bold tabular-nums tracking-tight cursor-none">
        {formatTime(phaseRemaining)}
      </div>
      <Button variant="destructive" size="sm" onClick={onAbort}>
        <Square className="size-3.5" />
        Stop
      </Button>
    </div>
  );
}
