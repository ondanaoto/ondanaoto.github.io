import experience from "@/content/experience.json";
import type { ExperienceEntry } from "@/types/content";
import Section from "./Section";

const entries = experience as ExperienceEntry[];

export default function Trajectory() {
  return (
    <Section title="Trajectory">
      <dl className="space-y-6">
        {entries.map((e, i) => (
          <div key={i} className="md:grid md:grid-cols-[8.5rem_1fr] md:gap-x-5">
            <dt className="mb-1 text-[0.875rem] italic text-mute md:mb-0 md:pt-[0.18rem]">
              {e.date}
            </dt>
            <dd className="text-[1.0625rem] leading-[1.75]">
              <div className="font-medium">{e.org}</div>
              <div className="text-mute">{e.note}</div>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
