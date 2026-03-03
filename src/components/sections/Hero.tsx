import { Github, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

const iconMap: Record<string, React.ReactNode> = {
  GitHub: <Github className="size-4" />,
};

export default function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-3">
        {profile.title}
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
        {profile.name}
      </h1>
      <p className="text-lg text-muted-foreground max-w-lg">
        {profile.description}
      </p>
      <div className="flex items-center gap-3 mt-6">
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
