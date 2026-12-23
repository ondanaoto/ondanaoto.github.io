import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RetroWindowProps {
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

export default function RetroWindow({
  className,
  bodyClassName,
  children,
}: RetroWindowProps) {
  return (
    <div className={cn("retro-window", className)}>
      <div className="retro-titlebar" aria-hidden="true">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
      <div className={cn("p-6 md:p-10", bodyClassName)}>{children}</div>
    </div>
  );
}
