import skills from "@/content/skills.json";
import type { Skills as SkillsType } from "@/types/content";
import Section from "./Section";

const s = skills as SkillsType;

const rows: { label: string; items: string[] }[] = [
  { label: "言語", items: s.languages },
  { label: "インフラ", items: s.infra },
];

export default function Skills() {
  return (
    <Section id="skills" title="スキル">
      <dl className="space-y-4 text-[1.0625rem] leading-[1.75]">
        {rows.map((r) => (
          <div key={r.label} className="md:grid md:grid-cols-[8rem_1fr]">
            <dt className="font-bold">{r.label}</dt>
            <dd>{r.items.join(", ")}.</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
