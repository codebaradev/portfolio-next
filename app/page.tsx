import { LanguageProvider } from "@/lib/i18n";
import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Experience } from "./sections/experience";
import { Gallery } from "./sections/gallery";
import { Hero } from "./sections/hero";
import { Projects } from "./sections/projects";
import { Services } from "./sections/services";
import { SiteFooter, SiteNav, WhatsAppFab } from "./sections/site-chrome";

export default function Home() {
  return (
    <LanguageProvider>
    <div className="flex min-h-full flex-col bg-background font-sans text-foreground">
      <SiteNav />
      <main id="top" className="mx-auto w-full max-w-4xl flex-1 px-6">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
    </LanguageProvider>
  );
}
