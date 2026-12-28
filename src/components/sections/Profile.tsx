import about from "@/content/about.json";
import socials from "@/content/socials.json";
import type { About, SocialLink } from "@/types/content";
import Section from "./Section";
import { ProfileList, type ProfileRow } from "./ProfileParts";

const a = about as About;
const links = socials as SocialLink[];

const rows: ProfileRow[] = [
  ...a.profile,
  { label: "興味", value: a.interests.join("、") },
  {
    label: "SNS",
    value: (
      <span className="flex flex-wrap gap-x-4 gap-y-1">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </span>
    ),
  },
];

export default function Profile() {
  return (
    <Section id="profile" title="プロフィール">
      <ProfileList items={rows} />
    </Section>
  );
}
