import socials from "@/content/socials.json";
import type { SocialLink } from "@/types/content";
import Section from "./Section";

const links = socials as SocialLink[];
const primary = links.find((s) => s.primary);
const rest = links.filter((s) => !s.primary);

export default function Footer() {
  return (
    <Section title="Correspondence">
      <p className="text-[1.0625rem] leading-[1.8]">
        お仕事の依頼歓迎です！
        {primary && (
          <a href={primary.href} target="_blank" rel="noopener noreferrer">
            {primary.label}(@sugakuyaro)
          </a>
        )}
        までご連絡ください。
      </p>
      <p className="mt-6 text-[0.9375rem] italic text-mute">
        Elsewhere on{" "}
        {rest.map((link, i) => (
          <span key={link.label}>
            {i > 0 && ", "}
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </span>
        ))}
        .
      </p>
    </Section>
  );
}
