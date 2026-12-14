import Hero from "@/components/sections/Hero";
import Now from "@/components/sections/Now";
import Trajectory from "@/components/sections/Trajectory";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <main className="mx-auto max-w-[48rem] px-6 pb-32 md:px-10">
      <Hero />
      <Now />
      <Trajectory />
      <Research />
      <Skills />
      <Footer />
    </main>
  );
}
