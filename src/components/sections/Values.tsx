import about from "@/content/about.json";
import type { About } from "@/types/content";
import Section from "./Section";
import { ValueGroupList } from "./ProfileParts";

const a = about as About;

export default function Values() {
  return (
    <Section id="values" title="大切にしたいこと">
      <div className="space-y-8">
        <ValueGroupList groups={a.values} />
      </div>
    </Section>
  );
}
