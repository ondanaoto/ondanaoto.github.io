import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import projects from "@/content/projects.json";
import type { Project } from "@/types/content";
import Section from "./Section";

const entries = projects as Project[];

function Detail({ title, items }: { title: string; items: string[] }) {
  const filled = items.filter((s) => s.trim() !== "");
  if (filled.length === 0) return null;
  return (
    <div>
      <h3 className="text-[0.875rem] font-bold">{title}</h3>
      {filled.length === 1 ? (
        <p className="leading-[1.8] text-mute">{filled[0]}</p>
      ) : (
        <ul className="list-disc pl-5 leading-[1.8] text-mute">
          {filled.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const CLOSE_MS = 160;

function prefersReducedMotion() {
  return (
    !window.matchMedia ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  const requestClose = () => {
    if (closing) return;
    if (prefersReducedMotion()) {
      onClose();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, CLOSE_MS);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (project && !el.open) el.showModal();
    if (!project && el.open) el.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      className={closing ? "project-dialog is-closing" : "project-dialog"}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      {project && (
        <>
          <div className="retro-titlebar shrink-0 justify-between">
            <span className="flex gap-1.5">
              <button
                type="button"
                className="dot dot-close"
                aria-hidden="true"
                tabIndex={-1}
                onClick={requestClose}
              />
              <span className="dot" aria-hidden="true" />
              <span className="dot" aria-hidden="true" />
            </span>
            <button
              type="button"
              className="project-dialog-close"
              aria-label="閉じる"
              onClick={requestClose}
            >
              ×
            </button>
          </div>
          <div className="project-dialog-body">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full border-b-2 border-[var(--retro-ink)] object-cover object-top"
            />
            <div className="flex flex-col gap-5 p-6 md:p-8">
              <div>
                <h2
                  id="project-dialog-title"
                  className="text-[1.5rem] md:text-[1.75rem] font-black leading-tight"
                >
                  {project.name}
                </h2>
                <p className="mt-2 leading-[1.8]">{project.summary}</p>
                <p className="mt-2 text-[0.9375rem]">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    サイトを開く ↗
                  </a>
                </p>
              </div>
              <Detail title="目的" items={[project.purpose]} />
              <Detail title="こだわり" items={project.craft} />
              <Detail title="学び" items={project.lessons} />
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

export default function Projects() {
  const track = useRef<HTMLUListElement>(null);
  const [selected, setSelected] = useState<number | null>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el?.scrollBy) return;
    const card = el.querySelector("li");
    const step = card
      ? card.getBoundingClientRect().width + 20
      : el.clientWidth;
    el.scrollBy({
      left: dir * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const controls = (
    <div className="flex shrink-0 gap-3">
      <button
        type="button"
        className="retro-icon-button"
        aria-label="前へ"
        onClick={() => scroll(-1)}
      >
        <ChevronLeft className="size-5" strokeWidth={3} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="retro-icon-button"
        aria-label="次へ"
        onClick={() => scroll(1)}
      >
        <ChevronRight className="size-5" strokeWidth={3} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <Section id="projects" title="個人開発" actions={controls} wide>
      <ul
        ref={track}
        aria-label="個人開発の作品"
        className="retro-scroll -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pt-1 pb-5"
      >
        {entries.map((p, i) => (
          <li
            key={p.name}
            className="project-card w-[85%] shrink-0 snap-start md:w-[21rem]"
          >
            <img
              src={p.image}
              alt={p.imageAlt}
              loading="lazy"
              className="aspect-[16/10] w-full border-b-2 border-[var(--retro-ink)] object-cover object-top"
            />
            <div className="p-4">
              <h3 className="text-[1.25rem] font-black leading-tight">
                <button
                  type="button"
                  className="project-card-trigger"
                  aria-haspopup="dialog"
                  onClick={() => setSelected(i)}
                >
                  {p.name}
                </button>
              </h3>
              <p className="mt-1 text-[0.9375rem] leading-[1.7] text-mute">
                {p.summary}
              </p>
              <p
                className="mt-3 font-mono text-[0.75rem] tracking-[0.04em]"
                aria-hidden="true"
              >
                詳しく見る →
              </p>
            </div>
          </li>
        ))}
      </ul>
      <ProjectDialog
        project={selected === null ? null : entries[selected]}
        onClose={() => setSelected(null)}
      />
    </Section>
  );
}
