import { Fragment } from "react";
import { publications } from "@/data/publications";

export default function Publication() {
  return (
    <section className="min-h-screen snap-start flex flex-col justify-center py-16">
      <div className="mx-auto w-full max-w-2xl">
        <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8">
          Publications
        </h2>
        <ul className="space-y-8">
          {publications.map((pub, i) => (
            <li key={i}>
              <h3 className="text-base sm:text-lg font-semibold leading-snug mb-2">
                {pub.title}
              </h3>
              <div className="flex flex-wrap items-center text-sm text-muted-foreground">
                {pub.venues.map((venue, j) => (
                  <Fragment key={venue.label}>
                    {j > 0 && <span className="mx-2 opacity-60">·</span>}
                    <a
                      href={venue.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-foreground underline underline-offset-4"
                    >
                      {venue.label}
                    </a>
                  </Fragment>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
