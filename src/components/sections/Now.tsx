import current from "@/content/current.json";
import type { CurrentRole } from "@/types/content";
import Section from "./Section";
import { ProfileList, ValueGroupList } from "./ProfileParts";

const now = current as CurrentRole;

export default function Now() {
  return (
    <Section id="now" title="現職">
      <ProfileList items={now.profile} />
      <div className="mt-10 space-y-8">
        <ValueGroupList groups={now.values} />
      </div>
    </Section>
  );
}
