import type { ReactNode } from "react";
import RetroWindow from "@/components/retro/RetroWindow";

interface SectionProps {
  id: string;
  title: string;
  actions?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}

export default function Section({
  id,
  title,
  actions,
  wide = false,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-8 py-6 md:py-8">
      <RetroWindow>
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-[1.5rem] md:text-[1.875rem] font-black leading-tight">
            {title}
          </h2>
          {actions}
        </div>
        <div className={wide ? undefined : "max-w-[38rem]"}>{children}</div>
      </RetroWindow>
    </section>
  );
}
