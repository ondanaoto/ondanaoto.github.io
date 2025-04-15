import { Metadata } from "next";
import Introduction from "@/app/components/Introduction";
import Projects from "@/app/components/Projects";
import Skills from "@/app/components/Skills";
import History from "./components/History";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Welcome to my personal portfolio showcasing my projects and skills.",
};

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <Introduction />
        <Projects />
        <Skills />
        <History />
      </main>
    </div>
  );
}
