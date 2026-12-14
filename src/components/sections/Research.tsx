import { Fragment } from "react";
import publications from "@/content/publications.json";
import type { PublicationEntry } from "@/types/content";
import Section from "./Section";

const entries = publications as PublicationEntry[];

export default function Research() {
  return (
    <Section title="Research">
      <ol className="space-y-7">
        {entries.map((pub, i) => (
          <li
            key={i}
            className="grid grid-cols-[2.25rem_1fr] gap-x-2 text-[1.0625rem] leading-[1.6]"
          >
            <span className="pt-[0.2rem] text-[0.9375rem] text-mute">
              [{i + 1}]
            </span>
            <div>
              <span>{pub.title}.</span>{" "}
              <span className="italic text-mute">
                {pub.venues.map((v, j) => (
                  <Fragment key={v.label}>
                    {j > 0 && "; "}
                    <a href={v.href} target="_blank" rel="noopener noreferrer">
                      {v.label}
                    </a>
                  </Fragment>
                ))}
                .
              </span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
