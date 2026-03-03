import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import History from "@/components/sections/History";
import Publication from "@/components/sections/Publication";

const sections = [
  { key: "hero", Component: Hero },
  { key: "projects", Component: Projects },
  { key: "history", Component: History },
  { key: "publications", Component: Publication },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto max-w-3xl px-4">
        {sections.map(({ key, Component }, i) => (
          <div
            key={key}
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <Component />
          </div>
        ))}
      </main>
    </div>
  );
}
