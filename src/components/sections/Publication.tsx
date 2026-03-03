import { FileText } from "lucide-react";
import { publications } from "@/data/publications";

export default function Publication() {
  return (
    <section className="py-16">
      <h2 className="text-2xl font-bold tracking-tight mb-8">Publications</h2>
      <div className="space-y-6">
        {publications.map((pub, i) => (
          <div
            key={i}
            className="rounded-xl border border-border bg-card p-5 transition-all hover:shadow-md"
          >
            <div className="flex items-start gap-3">
              <FileText className="size-5 text-muted-foreground mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold leading-snug">
                  {pub.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {pub.venues.map((venue) => (
                    <a
                      key={venue.label}
                      href={venue.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground hover:bg-secondary/70 transition-colors"
                    >
                      {venue.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
