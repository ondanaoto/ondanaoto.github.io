import current from "@/content/current.json";
import type { CurrentRole } from "@/types/content";
import Section from "./Section";

const now = current as CurrentRole;

export default function Now() {
  return (
    <Section id="now" title="現職">
      <p className="text-[1.0625rem] leading-[1.8]">
        {now.organization}で{now.role}として、{now.focus}
        に取り組んでいます。
      </p>
      {now.detail && (
        <p className="mt-6 text-[1.0625rem] leading-[1.8] text-mute">
          {now.detail}
        </p>
      )}
    </Section>
  );
}
