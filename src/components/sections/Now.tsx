import current from "@/content/current.json";
import type { CurrentRole } from "@/types/content";
import Section from "./Section";

const now = current as CurrentRole;

export default function Now() {
  return (
    <Section id="now" title="現職">
      <div className="space-y-10">
        {now.sections.map((s) => (
          <section key={s.title}>
            <h3 className="mb-3 text-[1.1875rem] font-bold leading-snug">
              {s.title}
            </h3>
            <div className="pl-3 md:pl-5">
              <div className="space-y-3 text-[1.0625rem] leading-[1.8]">
                {s.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {s.points && (
                <div className="mt-4">
                  <h4 className="mb-2 font-bold">{s.points.label}</h4>
                  <ul className="list-disc space-y-1.5 pl-5 text-[1.0625rem] leading-[1.75] text-mute">
                    {s.points.items.map((item) =>
                      typeof item === "string" ? (
                        <li key={item}>{item}</li>
                      ) : (
                        <li key={item.text}>
                          {item.text}
                          <p className="mt-0.5 text-[0.9375rem]">
                            {item.items.join(", ")}
                          </p>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
