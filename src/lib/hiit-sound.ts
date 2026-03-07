import type { HiitPhase } from "@/types";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function beep(frequency: number, duration: number, count: number = 1): void {
  const ctx = getAudioContext();
  const gap = 0.1;

  for (let i = 0; i < count; i++) {
    const startTime = ctx.currentTime + i * (duration + gap);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.value = 0.3;
    gain.gain.setValueAtTime(0.3, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }
}

export function playPhaseSound(phase: HiitPhase): void {
  switch (phase) {
    case "initialDelay":
      beep(440, 0.2, 1);
      break;
    case "work":
      beep(880, 0.15, 2);
      break;
    case "workRest":
      beep(660, 0.2, 1);
      break;
    case "moduleRest":
      beep(330, 0.3, 1);
      break;
    case "finished":
      beep(1046, 0.15, 3);
      break;
  }
}
