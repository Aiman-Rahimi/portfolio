import About from "@/components/About";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Life from "@/components/Life";
import MusicToggle from "@/components/MusicToggle";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Providers from "@/components/Providers";
import Recognition from "@/components/Recognition";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <Providers>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Life />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <MusicToggle />
      <Cursor />
    </Providers>
  );
}
