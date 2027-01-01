"use client";

import { Briefcase, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AnimatedContent from "@/components/AnimatedContent";
import { cardHover, Section, SectionHeading } from "@/components/site";
import { useContent } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Experience() {
  const { experience, sectionHeadings } = useContent().t;
  // ponytail: single rAF-throttled listener drives the timeline fill
  const listRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = listRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        setProgress(
          Math.min(
            Math.max((window.innerHeight * 0.65 - rect.top) / rect.height, 0),
            1
          )
        );
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Section id="experience">
      <AnimatedContent distance={40} duration={0.7}>
        <SectionHeading eyebrow={sectionHeadings.experience.eyebrow} title={sectionHeadings.experience.title} />
      </AnimatedContent>
      <div ref={listRef} className="relative mt-8">
        <div className="absolute top-2 bottom-2 left-4 w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />
        <div
          className="absolute top-2 left-4 w-px bg-gradient-to-b from-[#B07D4F] to-[#D2A679] shadow-[0_0_12px_1px_#B07D4F] sm:left-1/2 sm:-translate-x-1/2"
          style={{ height: `calc(${progress * 100}% - ${progress * 16}px)` }}
        />
        <ol className="flex flex-col">
          {experience.map((e, i) => (
            <li
              key={e.role}
              className="relative pb-8 pl-12 last:pb-0 sm:grid sm:grid-cols-2 sm:gap-12 sm:pl-0"
            >
              <span className="absolute top-1.5 left-4 size-3.5 -translate-x-1/2 rounded-full border-2 border-primary bg-background shadow-[0_0_12px_1px_#B07D4F] sm:left-1/2" />
              <AnimatedContent
                className={i % 2 === 0 ? "sm:col-start-1" : "sm:col-start-2"}
                direction="horizontal"
                reverse={i % 2 === 0}
                distance={60}
                duration={0.7}
              >
                <div
                  className={cn(
                    "rounded-2xl border border-border bg-card p-5",
                    cardHover
                  )}
                >
                  <p className="font-mono text-[11px] tracking-widest text-primary">
                    {e.period}
                  </p>
                  <h3 className="mt-1 font-semibold">
                    {e.role}{" "}
                    <span className="font-normal text-muted-foreground">
                      · {e.company}
                    </span>
                  </h3>
                  {e.location ? (
                    <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-muted-foreground">
                      <MapPin className="size-3.5" /> {e.location}
                    </p>
                  ) : null}
                  <ul className="mt-3 flex flex-col gap-1.5 text-sm leading-6 text-muted-foreground">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <Briefcase className="mt-1 size-3.5 shrink-0 text-primary/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedContent>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
