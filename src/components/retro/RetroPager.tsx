import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePager } from "./usePager";

interface RetroPagerProps<T> {
  items: T[];
  index: number;
  onIndex: (index: number) => void;
  itemKey: (item: T) => string;
  label: (item: T) => string;
  prevLabel: string;
  nextLabel: string;
  controlsClassName?: string;
  children: (item: T, index: number) => ReactNode;
}

export default function RetroPager<T>({
  items,
  index,
  onIndex,
  itemKey,
  label,
  prevLabel,
  nextLabel,
  controlsClassName = "top-4 right-4 md:top-5 md:right-5",
  children,
}: RetroPagerProps<T>) {
  const { viewportRef, trackRef, turn } = usePager(
    items.length,
    index,
    onIndex,
  );

  return (
    <div className="retro-pager relative">
      <p aria-live="polite" className="sr-only">
        {label(items[index])}
      </p>
      <div ref={viewportRef} className="retro-pager-view">
        <div
          className={cn(
            "retro-pager-float pointer-events-none absolute z-10 flex gap-3",
            controlsClassName,
          )}
        >
          <button
            type="button"
            className="retro-icon-button pointer-events-auto"
            aria-label={prevLabel}
            aria-disabled={index === 0}
            onClick={() => turn(-1)}
          >
            <ChevronLeft
              className="size-5"
              strokeWidth={3}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            className="retro-icon-button pointer-events-auto"
            aria-label={nextLabel}
            aria-disabled={index === items.length - 1}
            onClick={() => turn(1)}
          >
            <ChevronRight
              className="size-5"
              strokeWidth={3}
              aria-hidden="true"
            />
          </button>
        </div>
        <div ref={trackRef} className="retro-pager-track">
          {items.map((item, i) => (
            <div
              key={itemKey(item)}
              className="retro-pager-page"
              inert={i !== index}
              aria-hidden={i !== index || undefined}
            >
              {children(item, i)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
