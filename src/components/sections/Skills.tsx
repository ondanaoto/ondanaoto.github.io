import type { ReactNode } from "react";
import skills from "@/content/skills.json";
import type { Skills as SkillsType } from "@/types/content";
import Section from "./Section";

const s = skills as SkillsType;

const rows: { label: string; value: ReactNode }[] = [
  { label: "言語", value: `${s.languages.join(", ")}.` },
  { label: "インフラ", value: `${s.infra.join(", ")}.` },
  {
    label: "資格",
    value: (
      <ul className="space-y-1">
        {s.certifications.map((c) => (
          <li key={c.name}>
            {c.name}
            <span className="ml-2 inline-block whitespace-nowrap text-[0.875rem] text-mute">
              {c.year}年取得
            </span>
          </li>
        ))}
      </ul>
    ),
  },
];

export default function Skills() {
  return (
    <Section id="skills" title="スキル">
      <dl className="space-y-4 text-[1.0625rem] leading-[1.75]">
        {rows.map((r) => (
          <div key={r.label} className="md:grid md:grid-cols-[8rem_1fr]">
            <dt className="font-bold">{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
