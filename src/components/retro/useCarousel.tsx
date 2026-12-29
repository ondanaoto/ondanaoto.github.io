import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

const GAP_PX = 20;

export function useCarousel(onStep?: (dir: 1 | -1) => void) {
  const trackRef = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    if (onStep) {
      onStep(dir);
      return;
    }
    const el = trackRef.current;
    if (!el?.scrollBy) return;
    const card = el.querySelector("li");
    const step = card
      ? card.getBoundingClientRect().width + GAP_PX
      : el.clientWidth;
    el.scrollBy({
      left: dir * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const controls = (
    <div className="flex shrink-0 gap-3">
      <button
        type="button"
        className="retro-icon-button"
        aria-label="前へ"
        onClick={() => scroll(-1)}
      >
        <ChevronLeft className="size-5" strokeWidth={3} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="retro-icon-button"
        aria-label="次へ"
        onClick={() => scroll(1)}
      >
        <ChevronRight className="size-5" strokeWidth={3} aria-hidden="true" />
      </button>
    </div>
  );

  return { trackRef, controls };
}

export const carouselTrackClass =
  "retro-scroll -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pt-1 pb-5";

export const carouselItemClass = "w-[85%] shrink-0 snap-start md:w-[21rem]";
