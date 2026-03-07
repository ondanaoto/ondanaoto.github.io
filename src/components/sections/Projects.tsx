import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { projects } from "@/data/projects";
import { ProjectEntry } from "@/types";

function isExternal(url: string) {
  return url.startsWith("http");
}

function CardContent({ project }: { project: ProjectEntry }) {
  return (
    <>
      <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 mt-auto">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium hover:underline underline-offset-4 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {link.label}
            <ArrowUpRight className="size-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
          </a>
        ))}
      </div>
    </>
  );
}

const cardClassName =
  "group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:border-foreground/20";

export default function Projects() {
  return (
    <section className="py-16">
      <h2 className="text-2xl font-bold tracking-tight mb-8">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) =>
          project.site ? (
            isExternal(project.site) ? (
              <a
                key={project.title}
                href={project.site}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardClassName} block cursor-pointer no-underline text-inherit`}
              >
                <CardContent project={project} />
              </a>
            ) : (
              <Link
                key={project.title}
                to={project.site}
                className={`${cardClassName} block cursor-pointer no-underline text-inherit`}
              >
                <CardContent project={project} />
              </Link>
            )
          ) : (
            <div key={project.title} className={cardClassName}>
              <CardContent project={project} />
            </div>
          ),
        )}
      </div>
    </section>
  );
}
