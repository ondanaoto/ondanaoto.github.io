import experience from "@/content/experience.json";
import type { ExperienceEntry } from "@/types/content";
import Section from "./Section";

const entries = experience as ExperienceEntry[];

export default function Trajectory() {
  return (
    <Section id="trajectory" title="経歴">
      <dl className="space-y-6">
        {entries.map((e, i) => (
          <div key={i} className="md:grid md:grid-cols-[8.5rem_1fr] md:gap-x-5">
            <dt className="mb-1 font-mono text-[0.8125rem] text-mute md:mb-0 md:pt-[0.18rem]">
              {e.date}
            </dt>
            <dd className="text-[1.0625rem] leading-[1.75]">
              <div className="font-bold">{e.org}</div>
              <div className="text-mute">{e.note}</div>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
