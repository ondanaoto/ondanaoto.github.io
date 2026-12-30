import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const AXIS_LOCK_PX = 8;
const DISMISS_RATIO = 0.2;
const FADE_RATIO = 0.5;
const FLICK_MIN_PX = 32;
const FLICK_PX_PER_MS = 0.5;
const FLICK_STALE_MS = 100;
const SETTLE_MS = 220;

interface Drag {
  x: number;
  y: number;
  axis: "x" | "y" | null;
  dy: number;
  at: number;
  speed: number;
  scroller: HTMLElement | null;
}

function scrollerAt(target: EventTarget | null) {
  return target instanceof Element
    ? target.closest<HTMLElement>(".retro-pager-page, .retro-dialog-body")
    : null;
}

function canLeave(scroller: HTMLElement | null, dy: number) {
  if (!scroller) return true;
  const room = scroller.scrollHeight - scroller.clientHeight;
  if (room <= 1) return true;
  return dy > 0 ? scroller.scrollTop <= 0 : scroller.scrollTop >= room - 1;
}

export function useSwipeDismiss(
  ref: RefObject<HTMLDialogElement | null>,
  onDismiss: () => void,
) {
  const latest = useRef(onDismiss);

  useLayoutEffect(() => {
    latest.current = onDismiss;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let drag: Drag | null = null;
    let taken = false;
    let leaving = false;
    let timer = 0;

    const show = (dy: number, mode: "drag" | "settle") => {
      const fade = Math.abs(dy) / (window.innerHeight * FADE_RATIO);
      el.dataset.swipe = mode;
      el.style.setProperty("--swipe-y", `${dy}px`);
      el.style.setProperty("--swipe-fade", String(Math.min(1, fade)));
    };
    const clear = () => {
      window.clearTimeout(timer);
      delete el.dataset.swipe;
      el.style.removeProperty("--swipe-y");
      el.style.removeProperty("--swipe-fade");
    };
    const settle = () => {
      if (prefersReducedMotion()) {
        clear();
        return;
      }
      show(0, "settle");
      timer = window.setTimeout(clear, SETTLE_MS);
    };
    const leave = (dir: number) => {
      leaving = true;
      if (prefersReducedMotion()) {
        latest.current();
        return;
      }
      show(dir * window.innerHeight, "settle");
      timer = window.setTimeout(() => latest.current(), SETTLE_MS);
    };
    const release = () => {
      if (taken) settle();
      drag = null;
      taken = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (leaving || e.touches.length !== 1) {
        release();
        return;
      }
      const t = e.touches[0];
      drag = {
        x: t.clientX,
        y: t.clientY,
        axis: null,
        dy: 0,
        at: e.timeStamp,
        speed: 0,
        scroller: scrollerAt(e.target),
      };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!drag) return;
      if (e.touches.length !== 1) {
        release();
        return;
      }
      const t = e.touches[0];
      const dx = t.clientX - drag.x;
      const dy = t.clientY - drag.y;
      if (!drag.axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < AXIS_LOCK_PX) {
          if (dy !== 0 && canLeave(drag.scroller, dy)) e.preventDefault();
          return;
        }
        drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (drag.axis === "x" || !canLeave(drag.scroller, dy)) {
          drag = null;
          return;
        }
        window.clearTimeout(timer);
        taken = true;
      }
      e.preventDefault();
      const dt = e.timeStamp - drag.at;
      if (dt > 0) drag.speed = (0.7 * (dy - drag.dy)) / dt + 0.3 * drag.speed;
      drag.dy = dy;
      drag.at = e.timeStamp;
      show(dy, "drag");
    };
    const onTouchEnd = (e: TouchEvent) => {
      const done = drag;
      if (!done || !taken) {
        drag = null;
        return;
      }
      drag = null;
      taken = false;
      const far = Math.abs(done.dy) > window.innerHeight * DISMISS_RATIO;
      const flick =
        Math.abs(done.dy) > FLICK_MIN_PX &&
        e.timeStamp - done.at < FLICK_STALE_MS &&
        Math.abs(done.speed) > FLICK_PX_PER_MS &&
        Math.sign(done.speed) === Math.sign(done.dy);
      if (far || flick) leave(Math.sign(done.dy));
      else settle();
    };
    const onClose = () => {
      drag = null;
      taken = false;
      leaving = false;
      clear();
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", release);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", release);
      el.removeEventListener("close", onClose);
      window.clearTimeout(timer);
    };
  }, [ref]);
}
