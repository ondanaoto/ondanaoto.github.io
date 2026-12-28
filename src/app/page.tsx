import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import Profile from "@/components/sections/Profile";
import Values from "@/components/sections/Values";
import Trajectory from "@/components/sections/Trajectory";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/sections/Footer";

export default function Page() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView();
  }, []);

  return (
    <div className="retro">
      <main className="mx-auto max-w-[56rem] px-5 md:px-10">
        <Hero />
        <Profile />
        <Values />
        <Trajectory />
        <Projects />
        <Research />
        <Skills />
      </main>
      <div className="mx-auto max-w-[56rem] px-5 pb-16 md:px-10">
        <Footer />
      </div>
    </div>
  );
}
