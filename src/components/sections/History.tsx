import { history } from "@/data/history";

export default function History() {
  return (
    <section className="py-16">
      <h2 className="text-2xl font-bold tracking-tight mb-8">History</h2>
      <div className="relative ml-3 border-l-2 border-border pl-8 space-y-10">
        {history.map((entry, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 size-2.5 rounded-full bg-foreground" />
            <time className="block text-xs font-medium tracking-wide text-muted-foreground mb-1">
              {entry.date}
            </time>
            <h3 className="text-base font-semibold">{entry.title}</h3>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
              {entry.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
