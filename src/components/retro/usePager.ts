import { useEffect, useLayoutEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { wheelPager } from "@/lib/wheelPager";

const TURN_MS = 220;
const TURN_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const TOUCH_TURN = 0.15;
const WHEEL_TURN = 0.12;
const FLICK_MIN_PX = 24;
const FLICK_PX_PER_MS = 0.3;
const FLICK_STALE_MS = 100;
const AXIS_LOCK_PX = 8;
const EDGE_GIVE = 0.3;
const WHEEL_QUIET_MS = 120;
const WHEEL_UNIT_PX = [1, 16, 400];

interface Touch {
  x: number;
  y: number;
  axis: "x" | "y" | null;
  dx: number;
  at: number;
  speed: number;
}

export function usePager(
  count: number,
  index: number,
  onIndex: (index: number) => void,
) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const latest = useRef({ index, onIndex });
  const placed = useRef(false);

  useLayoutEffect(() => {
    latest.current = { index, onIndex };
  });

  const place = (offset: number, animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition =
      animate && !prefersReducedMotion()
        ? `transform ${TURN_MS}ms ${TURN_EASE}`
        : "none";
    track.style.transform = `translateX(calc(${-100 * latest.current.index}% + ${offset}px))`;
  };

  const give = (offset: number) => {
    const { index: i } = latest.current;
    const pastEnd = (i === 0 && offset > 0) || (i === count - 1 && offset < 0);
    return pastEnd ? offset * EDGE_GIVE : offset;
  };

  const turn = (dir: 1 | -1) => {
    const { index: i, onIndex: show } = latest.current;
    const next = Math.min(count - 1, Math.max(0, i + dir));
    if (next === i) place(0, true);
    else show(next);
  };

  useLayoutEffect(() => {
    place(0, placed.current);
    placed.current = true;
  }, [index]);

  useEffect(() => {
    const view = viewportRef.current;
    if (!view) return;

    let touch: Touch | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      touch =
        e.touches.length === 1
          ? {
              x: t.clientX,
              y: t.clientY,
              axis: null,
              dx: 0,
              at: e.timeStamp,
              speed: 0,
            }
          : null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!touch) return;
      const t = e.touches[0];
      const dx = t.clientX - touch.x;
      const dy = t.clientY - touch.y;
      if (!touch.axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < AXIS_LOCK_PX) return;
        touch.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }
      if (touch.axis !== "x") return;
      const dt = e.timeStamp - touch.at;
      if (dt > 0)
        touch.speed = (0.7 * (dx - touch.dx)) / dt + 0.3 * touch.speed;
      touch.dx = dx;
      touch.at = e.timeStamp;
      place(give(dx), false);
    };
    const onTouchEnd = (e: TouchEvent) => {
      const done = touch;
      touch = null;
      if (!done || done.axis !== "x") return;
      const far = Math.abs(done.dx) > view.clientWidth * TOUCH_TURN;
      const flick =
        Math.abs(done.dx) > FLICK_MIN_PX &&
        e.timeStamp - done.at < FLICK_STALE_MS &&
        Math.abs(done.speed) > FLICK_PX_PER_MS &&
        Math.sign(done.speed) === Math.sign(done.dx);
      if (far || flick) turn(done.dx < 0 ? 1 : -1);
      else place(0, true);
    };
    const onTouchCancel = () => {
      if (touch?.axis === "x") place(0, true);
      touch = null;
    };

    const wheel = wheelPager(() => view.clientWidth * WHEEL_TURN);
    let quiet = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      window.clearTimeout(quiet);
      quiet = window.setTimeout(() => {
        if (wheel.rest()) place(0, true);
      }, WHEEL_QUIET_MS);
      const step = wheel.wheel(
        e.deltaX * (WHEEL_UNIT_PX[e.deltaMode] ?? 1),
        Date.now(),
      );
      if (!step) return;
      if ("turn" in step) turn(step.turn);
      else place(give(step.pull), false);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const dir = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!dir) return;
      e.preventDefault();
      turn(dir);
    };

    view.addEventListener("touchstart", onTouchStart, { passive: true });
    view.addEventListener("touchmove", onTouchMove, { passive: true });
    view.addEventListener("touchend", onTouchEnd);
    view.addEventListener("touchcancel", onTouchCancel);
    view.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      view.removeEventListener("touchstart", onTouchStart);
      view.removeEventListener("touchmove", onTouchMove);
      view.removeEventListener("touchend", onTouchEnd);
      view.removeEventListener("touchcancel", onTouchCancel);
      view.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(quiet);
    };
  }, [count]);

  return { viewportRef, trackRef, turn };
}
