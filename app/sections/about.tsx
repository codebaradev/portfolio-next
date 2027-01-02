"use client";

import AnimatedContent from "@/components/AnimatedContent";
import { Section, SectionHeading } from "@/components/site";
import { useContent } from "@/lib/i18n";

export function About() {
  const { about, highlights, profile } = useContent().t;
  return (
    <Section id="about">
      <AnimatedContent distance={40} duration={0.7}>
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
      </AnimatedContent>
      <div className="mt-8 grid gap-6 sm:grid-cols-[320px_1fr]">
        <AnimatedContent distance={40} duration={0.7}>
          <div className="relative h-80 overflow-hidden rounded-2xl border border-border bg-card [perspective:1400px]">
            <div className="about-flip relative h-full w-full [transform-style:preserve-3d]">
              <img
                src={profile.image}
                alt={profile.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover [backface-visibility:hidden]"
              />
              <img
                src="/assets/damar.webp"
                alt={profile.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover [transform:rotateY(180deg)] [backface-visibility:hidden]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 text-left">
              <p className="font-semibold text-white">{profile.name}</p>
              <p className="mt-1 font-mono text-[11px] tracking-widest text-white/80">
                {profile.tagline}
              </p>
              <p className="mt-2 flex items-center gap-2 font-mono text-[11px] tracking-widest text-white/80">
                <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_#B07D4F]" />
                {profile.status}
              </p>
            </div>
          </div>
        </AnimatedContent>
        <AnimatedContent distance={40} duration={0.7} delay={0.1}>
          <div>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              {about.body}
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
