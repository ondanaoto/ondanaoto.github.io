import { Play, Square } from "lucide-react";
import type { HiitPhase } from "@/types";

const phaseLabels: Record<HiitPhase, string> = {
  initialDelay: "Ready",
  work: "Work",
  workRest: "Rest",
  moduleRest: "Break",
  finished: "Done",
};

const phaseBackgrounds: Record<HiitPhase, string> = {
  initialDelay: "var(--retro-panel)",
  work: "var(--hiit-work)",
  workRest: "var(--hiit-rest)",
  moduleRest: "var(--hiit-break)",
  finished: "var(--retro-panel)",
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
      <div className="flex justify-center py-2">
        <button
          type="button"
          onClick={onStart}
          aria-label="Start"
          className="hiit-start"
        >
          <Play className="ml-1 size-10 fill-current" strokeWidth={2.5} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <span
        className="hiit-phase"
        style={{ background: phaseBackgrounds[currentPhase] }}
      >
        {phaseLabels[currentPhase]}
      </span>
      <div className="cursor-none font-mono text-[8rem] font-bold leading-none tracking-tight tabular-nums md:text-[12rem]">
        {formatTime(phaseRemaining)}
      </div>
      <button type="button" className="hiit-button" onClick={onAbort}>
        <Square className="size-3.5 fill-current" />
        Stop
      </button>
    </div>
  );
}
