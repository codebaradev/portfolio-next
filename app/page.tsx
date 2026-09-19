import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Experience } from "./sections/experience";
import { Gallery } from "./sections/gallery";
import { Hero } from "./sections/hero";
import { Projects } from "./sections/projects";
import { SiteFooter, SiteNav } from "./sections/site-chrome";
import { Skills } from "./sections/skills";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-background font-sans text-foreground">
      <SiteNav />
      <main id="top" className="mx-auto w-full max-w-4xl flex-1 px-6">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Gallery />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
