"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, profile, site } from "@/lib/content";

export function SiteNav() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 font-mono text-xs tracking-widest text-primary">
          <img
            src={profile.image}
            alt={profile.alt}
            width={24}
            height={24}
            className="size-6 rounded-full border border-border object-cover"
          />
          {site.brand}
        </a>
        <div className="hidden items-center gap-5 font-mono text-xs tracking-widest text-muted-foreground lg:flex">
          {navLinks.map((l) => (
            <a key={l} href={`#${l}`} className="transition-colors hover:text-foreground">
              {l}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <a
            href="#contact"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
          >
            {site.hireCta}
          </a>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 px-6 py-6 font-mono text-xs tracking-widest text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>{site.footerLeft}</span>
        <span>{site.footerRight}</span>
      </div>
    </footer>
  );
}
