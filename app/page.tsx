import { LanguageProvider } from "@/lib/i18n";
import { About } from "./sections/about";
import { Contact } from "./sections/contact";
import { Experience } from "./sections/experience";
import { Hero } from "./sections/hero";
import { Projects } from "./sections/projects";
import { SiteFooter, SiteNav, WhatsAppFab } from "./sections/site-chrome";

export default function Home() {
  return (
    <LanguageProvider>
    <div className="flex min-h-full flex-col bg-background font-sans text-foreground">
      <SiteNav />
      <main id="top" className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
    </LanguageProvider>
  );
}
