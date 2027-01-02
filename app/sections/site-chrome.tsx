"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useContent, type Lang } from "@/lib/i18n";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const { lang, setLang, t: { navLinks, profile, site } } = useContent();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync theme from pre-hydration script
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
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 sm:bg-background/80 sm:backdrop-blur-md">
      <nav className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between gap-2 px-4 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 font-mono text-xs tracking-widest text-primary"
        >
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
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Select
            items={{ id: "ID", en: "EN" }}
            value={lang}
            onValueChange={(value) => setLang(value as Lang)}
          >
            <SelectTrigger
              size="sm"
              aria-label={lang === "id" ? "Pilih bahasa" : "Select language"}
              className="h-8 w-auto cursor-pointer gap-1 rounded-full border-border bg-transparent py-0 pr-2 pl-2.5 font-mono text-[11px] tracking-widest text-muted-foreground shadow-none transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:ring-0 data-[size=sm]:h-8 [&_svg]:size-3"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent
              align="end"
              className="min-w-24 rounded-xl font-mono text-xs tracking-widest"
            >
              <SelectItem value="id" className="cursor-pointer rounded-lg py-1.5 pl-2.5">
                ID
              </SelectItem>
              <SelectItem value="en" className="cursor-pointer rounded-lg py-1.5 pl-2.5">
                EN
              </SelectItem>
            </SelectContent>
          </Select>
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
            className="hidden rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 sm:inline-flex"
          >
            {site.hireCta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-background/95 px-4 pb-4 pt-2 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l}>
                <a
                  href={`#${l}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 font-mono text-xs tracking-widest text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 sm:hidden"
          >
            {site.hireCta}
          </a>
        </nav>
      )}
    </header>
  );
}

export function WhatsAppFab() {
  const { whatsapp, whatsappLabel } = useContent().t.contact;
  return (
    <a
      href={`https://wa.me/${whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappLabel}
      className="fixed bottom-10 right-10 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

export function SiteFooter() {
  const { site, profile, navLinks, contact } = useContent().t;
  const { copied, copy } = useCopy();
  const contactLinks = [
    { label: "email", href: `mailto:${contact.email}` },
    { label: "github", href: contact.githubUrl },
    { label: "linkedin", href: contact.linkedinUrl },
    { label: "whatsapp", href: `https://wa.me/${contact.whatsapp}` },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-footer-foreground/10 bg-footer text-footer-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/15 to-transparent"
      />
      <div className="relative mx-auto w-full max-w-4xl px-6 py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <img
                src={profile.image}
                alt={profile.alt}
                width={40}
                height={40}
                className="size-10 rounded-full border border-footer-foreground/15 object-cover"
              />
              <span className="flex flex-col">
                <span className="text-base font-semibold tracking-tight">
                  {site.brand}
                </span>
                <span className="font-mono text-[11px] tracking-widest text-footer-muted">
                  {profile.name}
                </span>
              </span>
            </a>
            <p className="mt-4 font-mono text-xs tracking-widest text-footer-muted">
              {profile.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:flex sm:gap-12">
            <nav aria-label={site.footerNav}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-footer-muted">
                {site.footerNav}
              </p>
              <ul className="mt-3 space-y-2 font-mono text-xs tracking-widest">
                {[...navLinks, "contact"].map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link}`}
                      className="capitalize text-footer-foreground/80 transition-colors hover:text-footer-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={site.footerConnect}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-footer-muted">
                {site.footerConnect}
              </p>
              <ul className="mt-3 space-y-2 font-mono text-xs tracking-widest">
                {contactLinks.map((item) =>
                  item.label === "email" ? (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => copy(contact.email)}
                        className={cn(
                          "cursor-pointer text-left transition-colors hover:text-footer-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                          copied ? "text-primary" : "text-footer-foreground/80"
                        )}
                      >
                        <span
                          key={copied ? "copied" : "email"}
                          aria-live="polite"
                          className="inline-block animate-in fade-in slide-in-from-bottom-1 duration-200"
                        >
                          {copied ? contact.emailCopied : item.label}
                        </span>
                      </button>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-footer-foreground/80 transition-colors hover:text-footer-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-footer-foreground/10 pt-6 font-mono text-[11px] tracking-widest text-footer-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{site.footerLeft.replace("{year}", String(new Date().getFullYear()))}</span>
          {/* <span>{site.footerRight}</span> */}
        </div>
      </div>
    </footer>
  );
}
