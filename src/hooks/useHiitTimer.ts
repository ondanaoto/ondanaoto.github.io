import { useState, useRef, useCallback, useEffect } from "react";
import type { HiitPhase } from "@/types";
import type { HiitParams } from "@/lib/hiit-storage";

interface PhaseEntry {
  type: HiitPhase;
  duration: number;
  moduleIndex: number;
  elapsedBeforeInModule: number;
}

function buildPhaseList(params: HiitParams): PhaseEntry[] {
  const phases: PhaseEntry[] = [];

  if (params.initialDelay > 0) {
    phases.push({
      type: "initialDelay",
      duration: params.initialDelay,
      moduleIndex: 0,
      elapsedBeforeInModule: 0,
    });
  }

  for (let m = 0; m < params.moduleRepeat; m++) {
    let elapsed = 0;
    for (let w = 0; w < params.workRepeat; w++) {
      phases.push({
        type: "work",
        duration: params.work,
        moduleIndex: m,
        elapsedBeforeInModule: elapsed,
      });
      elapsed += params.work;

      if (w < params.workRepeat - 1 && params.workRest > 0) {
        phases.push({
          type: "workRest",
          duration: params.workRest,
          moduleIndex: m,
          elapsedBeforeInModule: elapsed,
        });
        elapsed += params.workRest;
      }
    }

    if (m < params.moduleRepeat - 1 && params.moduleRest > 0) {
      phases.push({
        type: "moduleRest",
        duration: params.moduleRest,
        moduleIndex: m,
        elapsedBeforeInModule: elapsed,
      });
    }
  }

  return phases;
}

export interface HiitTimerState {
  running: boolean;
  currentPhase: HiitPhase;
  phaseRemaining: number;
  currentModuleIndex: number;
  elapsedInModule: number;
  elapsedInBreak: number;
}

export interface UseHiitTimerReturn {
  state: HiitTimerState;
  start: () => void;
  abort: () => void;
}

export function useHiitTimer(
  params: HiitParams,
  onPhaseChange?: (phase: HiitPhase) => void,
): UseHiitTimerReturn {
  const [state, setState] = useState<HiitTimerState>({
    running: false,
    currentPhase: "finished",
    phaseRemaining: 0,
    currentModuleIndex: 0,
    elapsedInModule: 0,
    elapsedInBreak: 0,
  });

  const rafRef = useRef<number>(0);
  const phasesRef = useRef<PhaseEntry[]>([]);
  const phaseIndexRef = useRef(0);
  const phaseStartRef = useRef(0);
  const runningRef = useRef(false);
  const onPhaseChangeRef = useRef(onPhaseChange);
  onPhaseChangeRef.current = onPhaseChange;

  const stop = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setState({
      running: false,
      currentPhase: "finished",
      phaseRemaining: 0,
      currentModuleIndex: 0,
      elapsedInModule: 0,
      elapsedInBreak: 0,
    });
  }, []);

  const tick = useCallback(() => {
    if (!runningRef.current) return;

    const phases = phasesRef.current;
    const idx = phaseIndexRef.current;

    if (idx >= phases.length) {
      onPhaseChangeRef.current?.("finished");
      stop();
      return;
    }

    const phase = phases[idx];
    const elapsed = (performance.now() - phaseStartRef.current) / 1000;
    const remaining = Math.max(phase.duration - elapsed, 0);

    const elapsedInModule =
      phase.type === "initialDelay" || phase.type === "moduleRest"
        ? 0
        : phase.elapsedBeforeInModule + Math.min(elapsed, phase.duration);

    const elapsedInBreak =
      phase.type === "moduleRest" ? Math.min(elapsed, phase.duration) : 0;

    setState({
      running: true,
      currentPhase: phase.type,
      phaseRemaining: remaining,
      currentModuleIndex: phase.moduleIndex,
      elapsedInModule,
      elapsedInBreak,
    });

    if (remaining <= 0) {
      phaseIndexRef.current++;
      phaseStartRef.current = performance.now();

      if (phaseIndexRef.current < phases.length) {
        onPhaseChangeRef.current?.(phases[phaseIndexRef.current].type);
      } else {
        onPhaseChangeRef.current?.("finished");
        stop();
        return;
      }
    }

    rafRef.current = requestAnimationFrame(tick);
  }, [stop]);

  const start = useCallback(() => {
    const phases = buildPhaseList(params);
    if (phases.length === 0) return;

    phasesRef.current = phases;
    phaseIndexRef.current = 0;
    phaseStartRef.current = performance.now();
    runningRef.current = true;

    onPhaseChangeRef.current?.(phases[0].type);

    setState({
      running: true,
      currentPhase: phases[0].type,
      phaseRemaining: phases[0].duration,
      currentModuleIndex: phases[0].moduleIndex,
      elapsedInModule: 0,
      elapsedInBreak: 0,
    });

    rafRef.current = requestAnimationFrame(tick);
  }, [params, tick]);

  const abort = useCallback(() => {
    stop();
  }, [stop]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return { state, start, abort };
}
