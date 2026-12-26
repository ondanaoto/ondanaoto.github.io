import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Now from "@/components/sections/Now";
import Trajectory from "@/components/sections/Trajectory";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/sections/Footer";

export default function Page() {
  // Content is rendered client-side, so the browser's native jump to a
  // `/#section` deep link fires before the target exists. Re-apply it once.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView();
  }, []);

  return (
    <div className="retro">
      <main className="mx-auto max-w-[56rem] px-5 md:px-10">
        <Hero />
        <About />
        <Now />
        <Trajectory />
        <Research />
        <Skills />
      </main>
      <div className="mx-auto max-w-[56rem] px-5 pb-16 md:px-10">
        <Footer />
      </div>
    </div>
  );
}
