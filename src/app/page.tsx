import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import FieldReels from "@/components/FieldReels";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Dock from "@/components/Dock";
import Contact from "@/components/Contact";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white overflow-x-clip">
      <Hero />
      <Projects />
      <FieldReels />
      <Testimonials />
      <Blog />
      <Skills />
      <Timeline />
      <Dock />
      <Contact />
    </main>
  );
}
