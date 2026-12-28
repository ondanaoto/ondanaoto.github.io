import { useMemo, useState } from "react";
import experience from "@/content/experience.json";
import publications from "@/content/publications.json";
import type {
  ExperienceEntry,
  ExperienceRole,
  PublicationEntry,
} from "@/types/content";
import RetroDialog from "@/components/retro/RetroDialog";
import {
  carouselItemClass,
  carouselTrackClass,
  useCarousel,
} from "@/components/retro/useCarousel";
import {
  anchorTimes,
  parsePeriod,
  periodIndexAt,
  timeAtPosition,
} from "@/lib/period";
import { prefersReducedMotion } from "@/lib/motion";
import Section from "./Section";
import TimelineBar from "./TimelineBar";
import { ValueGroupList } from "./ProfileParts";

const entries = experience as ExperienceEntry[];
const papers = publications as PublicationEntry[];

function RelatedPapers({ venues }: { venues: string[] }) {
  const items = venues.flatMap((label) => {
    const paper = papers.find((p) => p.venues.some((v) => v.label === label));
    const venue = paper?.venues.find((v) => v.label === label);
    return paper && venue ? [{ paper, venue }] : [];
  });
  if (items.length === 0) return null;
  return (
    <section>
      <h4 className="mb-2 text-[1rem] font-bold leading-snug">
        関連する研究実績
      </h4>
      <ul className="list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-[1.7]">
        {items.map(({ paper, venue }) => (
          <li key={venue.label}>
            {paper.title}.{" "}
            <a href={venue.href} target="_blank" rel="noopener noreferrer">
              {venue.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RoleBlock({ role }: { role: ExperienceRole }) {
  return (
    <section className="border-t-2 border-[var(--retro-ink)] pt-6">
      <p className="font-mono text-[0.875rem] text-mute">{role.period}</p>
      <h3 className="mt-0.5 text-[1.3125rem] font-black leading-snug">
        {role.title}
      </h3>
      <p className="mt-2 leading-[1.8]">{role.summary}</p>
      {(role.values || role.publications) && (
        <div className="mt-6 space-y-6">
          {role.values && <ValueGroupList groups={role.values} level={4} />}
          {role.publications && <RelatedPapers venues={role.publications} />}
        </div>
      )}
    </section>
  );
}

function ExperienceDetail({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="flex flex-col gap-8 p-6 md:p-8">
      <div>
        <p className="flex items-center gap-2 font-mono text-[0.875rem] text-mute">
          {entry.date}
          {entry.current && <span className="retro-badge">現職</span>}
        </p>
        <h2
          id="trajectory-dialog-title"
          className="mt-1 text-[1.5rem] md:text-[1.75rem] font-black leading-tight"
        >
          {entry.org}
        </h2>
        {!entry.roles && <p className="mt-3 leading-[1.8]">{entry.note}</p>}
      </div>
      {entry.roles?.map((role) => (
        <RoleBlock key={role.title} role={role} />
      ))}
    </div>
  );
}

function trackGeometry(el: HTMLUListElement) {
  const cards = el.querySelectorAll<HTMLLIElement>("li[data-card]");
  const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
  const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
  return { pad, step };
}

export default function Trajectory() {
  const { trackRef, controls } = useCarousel();
  const [selected, setSelected] = useState<number | null>(null);
  const [position, setPosition] = useState(0);
  const [highlighted, setHighlighted] = useState<number | null>(null);
  const periods = useMemo(
    () => entries.map((e) => parsePeriod(e.date, new Date())),
    [],
  );
  const anchors = useMemo(() => anchorTimes(periods), [periods]);
  const time = timeAtPosition(anchors, position);
  const active = periodIndexAt(periods, time);
  const entry = selected === null ? null : entries[selected];

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const { pad, step } = trackGeometry(el);
    if (step <= 0) return;
    const p = (el.scrollLeft - pad) / step;
    setPosition(Math.min(Math.max(p, 0), entries.length - 1));
  };

  const scrollToEntry = (i: number) => {
    const el = trackRef.current;
    if (!el?.scrollTo) return;
    const { pad, step } = trackGeometry(el);
    el.scrollTo({
      left: pad + i * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <Section id="trajectory" title="経歴" actions={controls} wide>
      <TimelineBar
        labels={entries.map((e) => `${e.org} ${e.date}`)}
        periods={periods}
        time={time}
        active={active}
        highlighted={highlighted}
        onSelect={scrollToEntry}
        onHighlight={setHighlighted}
      />
      <ul
        ref={trackRef}
        aria-label="経歴"
        className={carouselTrackClass}
        onScroll={handleScroll}
      >
        {entries.map((e, i) => (
          <li
            key={e.date}
            data-card
            className={carouselItemClass}
            onMouseEnter={() => setHighlighted(i)}
            onMouseLeave={() => setHighlighted(null)}
          >
            <div
              className="retro-card flex h-full flex-col"
              data-active={i === active || undefined}
              data-linked={i === highlighted || undefined}
            >
              <p className="retro-card-band flex items-center gap-2 font-mono text-[0.8125rem]">
                {e.date}
                {e.current && <span className="retro-badge">現職</span>}
              </p>
              <div className="flex flex-1 flex-col p-5 pt-4">
                <h3 className="text-[1.1875rem] font-black leading-snug">
                  <button
                    type="button"
                    className="retro-card-trigger"
                    aria-haspopup="dialog"
                    onClick={() => setSelected(i)}
                    onFocus={() => setHighlighted(i)}
                    onBlur={() => setHighlighted(null)}
                  >
                    {e.org}
                  </button>
                </h3>
                <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-[1.7] text-mute">
                  {e.note}
                </p>
                <p
                  className="mt-auto pt-3 font-mono text-[0.75rem] tracking-[0.04em]"
                  aria-hidden="true"
                >
                  詳しく見る →
                </p>
              </div>
            </div>
          </li>
        ))}
        <li
          aria-hidden="true"
          className="w-[calc(15%-1rem)] shrink-0 md:w-[calc(100%-22rem)]"
        />
      </ul>
      <RetroDialog
        open={entry !== null}
        titleId="trajectory-dialog-title"
        onClose={() => setSelected(null)}
      >
        {entry && <ExperienceDetail entry={entry} />}
      </RetroDialog>
    </Section>
  );
}
