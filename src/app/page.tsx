import Introduction from "@/components/sections/Introduction";
import Skills from "@/components/sections/Skills";
import History from "@/components/sections/History";
import Publication from "@/components/sections/Publication";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <div className="opacity-0 animate-fade-in">
          <Introduction />
        </div>
        <div
          className="opacity-0 animate-fade-in"
          style={{ animationDelay: "100ms" }}
        >
          <Skills />
        </div>
        <div
          className="opacity-0 animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          <History />
        </div>
        <div
          className="opacity-0 animate-fade-in"
          style={{ animationDelay: "300ms" }}
        >
          <Publication />
        </div>
      </main>
    </div>
  );
}
