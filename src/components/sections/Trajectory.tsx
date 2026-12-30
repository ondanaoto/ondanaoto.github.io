import { useId, useMemo, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import experience from "@/content/experience.json";
import publications from "@/content/publications.json";
import type {
  ExperienceEntry,
  ExperienceRole,
  PublicationEntry,
} from "@/types/content";
import RetroDialog from "@/components/retro/RetroDialog";
import RetroPager from "@/components/retro/RetroPager";
import {
  carouselItemClass,
  carouselTrackClass,
  useCarousel,
} from "@/components/retro/useCarousel";
import {
  anchorTimes,
  parsePeriod,
  periodIndexAt,
  positionAt,
  timeAtPosition,
} from "@/lib/period";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import Citation from "./Citation";
import Section from "./Section";
import TimelineBar from "./TimelineBar";
import { ValueGroupList } from "./ProfileParts";

const entries = experience as ExperienceEntry[];
const papers = publications as PublicationEntry[];

function titleId(index: number) {
  return `trajectory-title-${index}`;
}

function relatedPapers(venues: string[]) {
  return venues.flatMap((label) => {
    const paper = papers.find((p) => p.venues.some((v) => v.label === label));
    const venue = paper?.venues.find((v) => v.label === label);
    return paper && venue ? [{ paper, venue }] : [];
  });
}

function Disclosure({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="retro-disclosure mt-3" data-open={open || undefined}>
      <button
        type="button"
        className="font-mono text-[0.8125rem]"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
        {label}
      </button>
      <div id={panelId} className="retro-disclosure-panel">
        <div>
          <div className="space-y-4 pt-3 pb-1">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Detail({
  label,
  count,
  collapse,
  children,
}: {
  label: string;
  count?: number;
  collapse: boolean;
  children: ReactNode;
}) {
  if (collapse) {
    return (
      <Disclosure label={count ? `${label}（${count}件）` : label}>
        {children}
      </Disclosure>
    );
  }
  return (
    <section className="mt-4">
      <h4 className="mb-1.5 text-[0.9375rem] font-bold leading-snug">
        {label}
      </h4>
      {children}
    </section>
  );
}

function RoleBlock({
  role,
  collapse,
  ruled,
}: {
  role: ExperienceRole;
  collapse: boolean;
  ruled: boolean;
}) {
  const items = relatedPapers(role.publications ?? []);
  const meta = [role.period, role.role].filter(Boolean).join(" / ");
  return (
    <section
      className={cn(
        ruled && "border-l-2 border-[var(--retro-ink)] pl-4 md:pl-5",
      )}
    >
      {meta && <p className="font-mono text-[0.8125rem] text-mute">{meta}</p>}
      <h3 className="text-[1.25rem] font-black leading-snug text-balance [word-break:auto-phrase]">
        {role.title}
      </h3>
      <p className="mt-1.5 text-[1.0625rem] leading-[1.8]">{role.summary}</p>
      {role.links?.map((link) => (
        <p key={link.href} className="mt-1.5 text-[0.9375rem]">
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label} ↗
          </a>
        </p>
      ))}
      {role.highlights && (
        <Detail label="主な経験" collapse={collapse}>
          <ul className="list-disc space-y-1 pl-5 text-[0.9375rem] leading-[1.7]">
            {role.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </Detail>
      )}
      {role.values && (
        <Detail label="心がけていること" collapse={collapse}>
          <ValueGroupList groups={role.values} level={4} />
        </Detail>
      )}
      {items.length > 0 && (
        <Detail
          label="関連する研究実績"
          count={items.length}
          collapse={collapse}
        >
          <ul className="list-disc space-y-1 pl-5 text-[0.9375rem] leading-[1.7]">
            {items.map(({ paper, venue }) => (
              <li key={venue.label}>
                {paper.title}.{" "}
                <a href={venue.href} target="_blank" rel="noopener noreferrer">
                  {venue.label}
                </a>
              </li>
            ))}
          </ul>
        </Detail>
      )}
    </section>
  );
}

function ExperienceDetail({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  const ruled = (entry.roles?.length ?? 0) > 1;
  return (
    <div className="flex flex-col gap-7 p-6 md:p-8">
      <div>
        <p className="flex min-h-10 items-center gap-2 pr-[6.5rem] font-mono text-[0.875rem] text-mute">
          {entry.date}
          {entry.current && <span className="retro-badge">現職</span>}
        </p>
        <h2
          id={titleId(index)}
          className="mt-1 text-[1.5rem] md:text-[1.75rem] font-black leading-tight"
        >
          {entry.org}
        </h2>
        {!entry.roles && <p className="mt-3 leading-[1.8]">{entry.note}</p>}
        {entry.books && (
          <section className="mt-6">
            <h3 className="mb-1.5 text-[0.9375rem] font-bold leading-snug">
              主に読んでいた本
            </h3>
            <ul className="list-disc space-y-1 pl-5 text-[0.9375rem] leading-[1.7]">
              {entry.books.map((b) => (
                <li key={b.title}>
                  <Citation book={b} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {entry.roles?.map((role) => (
        <RoleBlock
          key={role.title}
          role={role}
          collapse={entry.collapseDetails ?? false}
          ruled={ruled}
        />
      ))}
    </div>
  );
}

function cardStops(el: HTMLUListElement) {
  const max = el.scrollWidth - el.clientWidth;
  const origin =
    el.getBoundingClientRect().left + el.clientLeft - el.scrollLeft;
  return [...el.querySelectorAll<HTMLLIElement>("li[data-card]")].map((li) => {
    const r = li.getBoundingClientRect();
    const centred = r.left - origin + r.width / 2 - el.clientWidth / 2;
    return Math.min(Math.max(centred, 0), max);
  });
}

export default function Trajectory() {
  const { trackRef, controls } = useCarousel((dir) => {
    const el = trackRef.current;
    if (!el) return;
    const here = Math.round(positionAt(cardStops(el), el.scrollLeft));
    scrollToEntry(Math.min(Math.max(here + dir, 0), entries.length - 1));
  });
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

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setPosition(positionAt(cardStops(el), el.scrollLeft, 1));
  };

  const scrollToEntry = (i: number) => {
    const el = trackRef.current;
    if (!el?.scrollTo) return;
    el.scrollTo({
      left: cardStops(el)[i],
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
            className={cn(carouselItemClass, "snap-center")}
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
      </ul>
      <RetroDialog
        open={selected !== null}
        titleId={selected === null ? "" : titleId(selected)}
        onClose={() => setSelected(null)}
      >
        {selected !== null && (
          <RetroPager
            items={entries}
            index={selected}
            onIndex={setSelected}
            itemKey={(e) => e.date}
            label={(e) => e.org}
            prevLabel="前の経歴"
            nextLabel="次の経歴"
            overlayControls
            controlsClassName="top-6 right-6 md:top-8 md:right-8"
          >
            {(e, i) => <ExperienceDetail entry={e} index={i} />}
          </RetroPager>
        )}
      </RetroDialog>
    </Section>
  );
}
