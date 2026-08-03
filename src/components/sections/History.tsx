import { history } from "@/data/history";

export default function History() {
  return (
    <section className="min-h-screen snap-start flex flex-col justify-center py-16">
      <div className="mx-auto w-full max-w-2xl">
        <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8">
          History
        </h2>
        <div className="relative ml-3 border-l-2 border-border pl-8 space-y-8">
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
      </div>
    </section>
  );
}
