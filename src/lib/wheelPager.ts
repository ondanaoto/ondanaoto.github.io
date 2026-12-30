const NEW_STREAM_MS = 150;
const TURN_LOCK_MS = 200;
const SMOOTH = 3;
const DECLINE = 0.75;
const SURGE = 1.6;
const SURGE_MIN_PX = 4;

export type WheelStep = { pull: number } | { turn: 1 | -1 } | null;

export function wheelPager(turnAt: () => number) {
  let last = -Infinity;
  let sign = 0;
  let pull = 0;
  let spent = false;
  let lockedUntil = -Infinity;
  let recent: number[] = [];
  let peak = 0;
  let valley = Infinity;
  let rise = 0;

  const restart = () => {
    recent = [];
    peak = 0;
    valley = Infinity;
    rise = 0;
  };

  const reset = () => {
    restart();
    sign = 0;
    pull = 0;
    spent = false;
  };

  const commit = (now: number): WheelStep => {
    if (Math.abs(pull) <= turnAt()) return { pull };
    const turn = pull < 0 ? 1 : -1;
    spent = true;
    pull = 0;
    restart();
    lockedUntil = now + TURN_LOCK_MS;
    return { turn };
  };

  const track = (dx: number) => {
    recent.push(Math.abs(dx));
    if (recent.length > SMOOTH) recent.shift();
    const level = recent.reduce((sum, v) => sum + v, 0) / recent.length;
    if (level > peak) {
      peak = level;
      valley = level;
      rise = 0;
    } else if (level < valley) {
      valley = level;
      rise = 0;
    } else {
      rise += dx;
    }
    return (
      recent.length === SMOOTH &&
      valley <= peak * DECLINE &&
      level >= Math.max(valley * SURGE, valley + SURGE_MIN_PX)
    );
  };

  return {
    wheel(dx: number, now: number): WheelStep {
      if (now - last > NEW_STREAM_MS) reset();
      last = now;
      const backward = sign !== 0 && Math.sign(dx) === -sign;
      if (spent && backward && Math.abs(dx) < SURGE_MIN_PX) return null;
      sign = Math.sign(dx) || sign;
      if (!spent) {
        pull -= dx;
        return commit(now);
      }
      const surging = track(dx);
      if (now < lockedUntil) return null;
      if (backward) {
        spent = false;
        pull = -dx;
        return commit(now);
      }
      if (!surging) return null;
      spent = false;
      pull = -rise;
      return commit(now);
    },
    rest() {
      const springBack = !spent && pull !== 0;
      reset();
      return springBack;
    },
  };
}
