"use client";

import { ArrowUpRight } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import { cardHover, Chip, Eyebrow, Section } from "@/components/site";
import { useContent } from "@/lib/i18n";
import { resolveIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function Projects() {
  const { projects, sectionHeadings } = useContent().t;
  return (
    <Section id="projects">
      <AnimatedContent distance={40} duration={0.7}>
        <Eyebrow>{sectionHeadings.projects.eyebrow}</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {sectionHeadings.projects.title}
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 font-mono text-xs tracking-widest text-primary hover:underline"
          >
            {sectionHeadings.projects.cta} <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </AnimatedContent>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {projects.map((p, i) => {
          const Icon = resolveIcon(p.icon);
          const isLastOdd =
            projects.length % 2 === 1 && i === projects.length - 1;
          return (
          <AnimatedContent
            key={p.index}
            distance={40}
            duration={0.7}
            delay={(i % 2) * 0.1}
            className={cn(isLastOdd && "sm:col-span-2")}
          >
            <a
              href={p.href}
              target={p.href.startsWith("http") ? "_blank" : undefined}
              rel={p.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={cn(
                "group block overflow-hidden rounded-2xl border border-border bg-card",
                cardHover
              )}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={p.thumb}
                  alt={`${p.title} thumbnail`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="hero-beam absolute inset-0 opacity-40" />
                <Icon className="absolute bottom-4 left-4 size-6 text-white/90" />
                <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 font-mono text-[11px] tracking-widest text-white">
                  {p.index}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                  <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </ul>
              </div>
            </a>
          </AnimatedContent>
          );
        })}
      </div>
    </Section>
  );
}
