import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  children: ReactNode;
}

export default function Section({ title, children }: SectionProps) {
  return (
    <section className="py-14 md:py-20">
      <h2 className="mb-6 text-[1.5rem] md:text-[1.75rem] font-medium leading-tight tracking-[-0.005em]">
        {title}
      </h2>
      <div className="max-w-[36rem]">{children}</div>
    </section>
  );
}
