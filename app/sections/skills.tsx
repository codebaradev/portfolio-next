"use client";

import AnimatedContent from "@/components/AnimatedContent";
import { cardHover, Chip, Section, SectionHeading } from "@/components/site";
import { sectionHeadings, skillGroups } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Skills() {
  return (
    <Section id="skills">
      <AnimatedContent distance={40} duration={0.7}>
        <SectionHeading eyebrow={sectionHeadings.skills.eyebrow} title={sectionHeadings.skills.title} />
      </AnimatedContent>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {skillGroups.map((s, i) => (
          <AnimatedContent key={s.title} distance={40} duration={0.7} delay={(i % 3) * 0.1}>
            <article className={cn("rounded-2xl border border-border bg-card p-5", cardHover)}>
              <s.icon className="size-5 text-primary" />
              <p className="mt-4 font-mono text-[11px] tracking-widest text-muted-foreground">
                {s.tag}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.body}</p>
              <div className="mt-4 flex flex-col gap-3">
                {s.bars.map((b) => (
                  <div key={b.name}>
                    <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-muted-foreground">
                      <span>{b.name}</span>
                      <span className="text-primary">{b.level}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#B07D4F] to-[#D2A679]"
                        style={{ width: `${b.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {s.items.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ul>
            </article>
          </AnimatedContent>
        ))}
      </div>
    </Section>
  );
}
