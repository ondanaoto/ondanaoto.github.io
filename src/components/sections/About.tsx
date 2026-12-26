import about from "@/content/about.json";
import type { About as AboutType } from "@/types/content";
import Section from "./Section";
import { ProfileList, SubSection, ValueGroupList } from "./ProfileParts";

const a = about as AboutType;

export default function About() {
  return (
    <Section id="about" title="私について">
      <ProfileList items={a.profile} />
      <div className="mt-10 space-y-8">
        <ValueGroupList groups={a.values} />
        <SubSection title="興味">
          <p className="text-[1.0625rem] leading-[1.75]">
            {a.interests.join("、")}
          </p>
        </SubSection>
      </div>
    </Section>
  );
}
