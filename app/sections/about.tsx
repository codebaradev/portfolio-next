"use client";

import AnimatedContent from "@/components/AnimatedContent";
import { Section, SectionHeading } from "@/components/site";
import { highlights } from "@/lib/content";

export function About() {
  return (
    <Section id="about">
      <AnimatedContent distance={40} duration={0.7}>
        <SectionHeading eyebrow="// about" title="Ship calmly, measure everything." />
      </AnimatedContent>
      <div className="mt-8 grid gap-6 sm:grid-cols-[240px_1fr]">
        <AnimatedContent distance={40} duration={0.7}>
          <div className="rounded-2xl border border-border bg-card p-6 text-center">
            <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B07D4F] to-[#7A5230] font-mono text-xl font-bold text-white shadow-[0_0_40px_-10px_#B07D4F]">
              SE
            </div>
            <p className="mt-4 font-semibold">Software Engineer</p>
            <p className="mt-1 font-mono text-[11px] tracking-widest text-muted-foreground">
              web · devops · ai
            </p>
            <div className="mt-4 flex items-center justify-center gap-2 font-mono text-[11px] tracking-widest text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_#B07D4F]" />
              available now
            </div>
          </div>
        </AnimatedContent>
        <AnimatedContent distance={40} duration={0.7} delay={0.1}>
          <div>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              I like owning the whole path — UI, API, pipeline, and the model
              call in between. My default is small diffs, boring infra, and
              features with metrics attached. Currently deep into AI-assisted
              developer tooling and cost-sane cloud setups.
            </p>
            <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="rounded-xl border border-border bg-card px-4 py-3 text-muted-foreground"
                >
                  <span className="mr-2 text-primary">✦</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedContent>
      </div>
    </Section>
  );
}
