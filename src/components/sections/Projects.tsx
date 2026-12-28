import { useState } from "react";
import projects from "@/content/projects.json";
import type { Project } from "@/types/content";
import RetroDialog from "@/components/retro/RetroDialog";
import {
  carouselItemClass,
  carouselTrackClass,
  useCarousel,
} from "@/components/retro/useCarousel";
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

function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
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
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              サイトを開く ↗
            </a>
          </p>
        </div>
        <Detail title="目的" items={[project.purpose]} />
        <Detail title="こだわり" items={project.craft} />
        <Detail title="学び" items={project.lessons} />
      </div>
    </>
  );
}

export default function Projects() {
  const { trackRef, controls } = useCarousel();
  const [selected, setSelected] = useState<number | null>(null);
  const project = selected === null ? null : entries[selected];

  return (
    <Section id="projects" title="個人開発" actions={controls} wide>
      <ul
        ref={trackRef}
        aria-label="個人開発の作品"
        className={carouselTrackClass}
      >
        {entries.map((p, i) => (
          <li key={p.name} className={carouselItemClass}>
            <div className="retro-card h-full">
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
                    className="retro-card-trigger"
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
            </div>
          </li>
        ))}
      </ul>
      <RetroDialog
        open={project !== null}
        titleId="project-dialog-title"
        onClose={() => setSelected(null)}
      >
        {project && <ProjectDetail project={project} />}
      </RetroDialog>
    </Section>
  );
}
