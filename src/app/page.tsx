import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import Profile from "@/components/sections/Profile";
import Values from "@/components/sections/Values";
import Trajectory from "@/components/sections/Trajectory";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Bookshelf from "@/components/sections/Bookshelf";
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
        <Bookshelf />
        <Values />
        <Trajectory />
        <Projects />
        <Research />
      </main>
      <div className="mx-auto max-w-[56rem] px-5 pb-16 md:px-10">
        <Footer />
      </div>
    </div>
  );
}
