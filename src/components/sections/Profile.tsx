import about from "@/content/about.json";
import skills from "@/content/skills.json";
import socials from "@/content/socials.json";
import type { About, Skills, SocialLink } from "@/types/content";
import Section from "./Section";
import { ProfileList, type ProfileRow } from "./ProfileParts";

const a = about as About;
const s = skills as Skills;
const links = socials as SocialLink[];

const rows: ProfileRow[] = [
  ...a.profile,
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
  { label: "興味", value: a.interests.join("、") },
  { label: "言語", value: `${s.languages.join(", ")}.` },
  { label: "インフラ", value: `${s.infra.join(", ")}.` },
];

export default function Profile() {
  return (
    <Section id="profile" title="プロフィール">
      <ProfileList items={rows} />
    </Section>
  );
}
