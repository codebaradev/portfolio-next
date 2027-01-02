"use client";

import { ArrowUpRight } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import { cardHover, Chip, Eyebrow, Section } from "@/components/site";
import { useContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Projects() {
  const { projects, sectionHeadings } = useContent().t;
  const [featured, ...rest] = projects;

  return (
    <Section id="projects">
      <AnimatedContent distance={40} duration={0.7}>
        <Eyebrow>{sectionHeadings.projects.eyebrow}</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-3">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {sectionHeadings.projects.title}
            </h2>
            <span
              aria-hidden
              className="mb-1 font-mono text-xs tracking-widest text-muted-foreground"
            >
              ({String(projects.length).padStart(2, "0")})
            </span>
          </div>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1 font-mono text-xs tracking-widest text-primary hover:underline"
          >
            {sectionHeadings.projects.cta}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </AnimatedContent>

      <div className="mt-8 grid gap-5">
        {featured ? (
          <AnimatedContent distance={40} duration={0.7}>
            <a
              href={featured.href}
              target={featured.href.startsWith("http") ? "_blank" : undefined}
              rel={
                featured.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className={cn(
                "group relative block overflow-hidden rounded-3xl border border-border bg-card",
                cardHover
              )}
            >
              <div className="grid sm:grid-cols-[1.05fr_1fr]">
                <div className="relative h-56 overflow-hidden sm:h-auto sm:min-h-[340px]">
                  <img
                    src={featured.thumb}
                    alt={`${featured.title} thumbnail`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="hero-beam absolute inset-0 opacity-30 mix-blend-overlay" />
                </div>


                <div className="relative flex flex-col justify-between p-6 sm:p-8">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-3 right-6 font-mono text-6xl font-bold text-primary/10 transition-colors duration-500 group-hover:text-primary/20"
                  >
                    {featured.index}
                  </span>
                  <div className="relative">
                    <h3 className="max-w-sm pr-16 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
                      {featured.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                      {featured.body}
                    </p>
                  </div>
                  <div className="relative mt-6 flex items-end justify-between gap-4">
                    <ul className="flex flex-wrap gap-1.5">
                      {featured.tags.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </ul>
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </a>
          </AnimatedContent>
        ) : null}

        {rest.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {rest.map((p, i) => (
              <AnimatedContent
                key={p.index}
                distance={40}
                duration={0.7}
                delay={i * 0.1}
                className="h-full"
              >
                <a
                  href={p.href}
                  target={p.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    p.href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card",
                    cardHover
                  )}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={p.thumb}
                      alt={`${p.title} thumbnail`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <div className="hero-beam absolute inset-0 opacity-35" />
                  </div>
                  <div className="relative flex flex-1 flex-col p-5 sm:p-6">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute top-3 right-5 font-mono text-5xl font-bold text-primary/10 transition-colors duration-500 group-hover:text-primary/20"
                    >
                      {p.index}
                    </span>
                    <h3 className="relative pr-16 text-lg font-semibold tracking-tight text-balance">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {p.body}
                    </p>
                    <div className="mt-auto flex items-end justify-between gap-4 pt-4">
                      <ul className="flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <Chip key={t}>{t}</Chip>
                        ))}
                      </ul>
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </AnimatedContent>
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  );
}
