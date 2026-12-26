import about from "@/content/about.json";
import type { About as AboutType } from "@/types/content";
import Section from "./Section";

const a = about as AboutType;

export default function About() {
  return (
    <Section id="about" title="私について">
      <dl className="space-y-2 text-[1.0625rem] leading-[1.75]">
        {a.profile.map((p) => (
          <div key={p.label} className="grid grid-cols-[6rem_1fr]">
            <dt className="font-bold">{p.label}</dt>
            <dd>{p.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-10 space-y-8">
        {a.values.map((v) => (
          <section key={v.title}>
            <h3 className="mb-3 text-[1.1875rem] font-bold leading-snug">
              {v.title}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-[1.0625rem] leading-[1.75]">
              {v.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h3 className="mb-3 text-[1.1875rem] font-bold leading-snug">興味</h3>
          <p className="text-[1.0625rem] leading-[1.75]">
            {a.interests.join("、")}
          </p>
        </section>
      </div>
    </Section>
  );
}
