import { ExternalLink, Mail } from "lucide-react";
import {
  SiYoutube,
  SiX,
  SiNote,
  SiGithub,
} from "@icons-pack/react-simple-icons";
import { Button } from "@/components/ui/button";
import { profile, contactEmail } from "@/data/profile";

const iconMap: Record<string, React.ReactNode> = {
  YouTube: <SiYoutube className="size-4" />,
  X: <SiX className="size-4" />,
  Note: <SiNote className="size-4" />,
  GitHub: <SiGithub className="size-4" />,
};

export default function Hero() {
  return (
    <section className="min-h-screen snap-start flex flex-col justify-center py-20">
      <p className="text-sm font-medium tracking-widest text-muted-foreground mb-3">
        {profile.title}
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {profile.name}
      </h1>
      <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
        {profile.description}
      </p>
      <div className="mt-8">
        <Button asChild size="lg">
          <a
            href={`mailto:${contactEmail}?subject=${encodeURIComponent(
              "お仕事のご相談",
            )}`}
          >
            <Mail className="size-4" />
            お仕事のご相談
          </a>
        </Button>
      </div>
      <div className="flex items-center gap-4 mt-6">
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
