import { ExternalLink } from "lucide-react";
import {
  SiYoutube,
  SiX,
  SiNote,
  SiGithub,
} from "@icons-pack/react-simple-icons";
import { profile } from "@/data/profile";

const iconMap: Record<string, React.ReactNode> = {
  YouTube: <SiYoutube className="size-4" />,
  X: <SiX className="size-4" />,
  Note: <SiNote className="size-4" />,
  GitHub: <SiGithub className="size-4" />,
};

export default function Hero() {
  return (
    <section className="min-h-screen snap-start flex flex-col justify-center py-20">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {profile.name}
      </h1>
      <div className="flex items-center gap-4 mt-8">
        {profile.socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {iconMap[link.label] ?? <ExternalLink className="size-3.5" />}
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
