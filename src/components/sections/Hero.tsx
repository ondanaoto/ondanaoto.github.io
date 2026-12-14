import identity from "@/content/identity.json";
import type { Identity } from "@/types/content";

const id = identity as Identity;

export default function Hero() {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-20">
      <h1 className="text-[2rem] md:text-[2.75rem] font-medium leading-[1.1] tracking-[-0.015em]">
        Forward Deployed Engineer.
      </h1>
      <p className="mt-8 text-[1.0625rem] md:text-[1.1875rem] leading-[1.75] max-w-[36rem]">
        {id.summary}
      </p>
      <p className="mt-16 text-[0.9375rem] italic text-mute">
        {id.name} / {id.nameEn}
      </p>
    </section>
  );
}
