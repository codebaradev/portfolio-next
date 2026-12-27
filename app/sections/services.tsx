"use client";

import AnimatedContent from "@/components/AnimatedContent";
import { cardHover, Eyebrow, Section } from "@/components/site";
import { useContent } from "@/lib/i18n";
import { resolveIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function Services() {
  const { services, sectionHeadings } = useContent().t;
  const heading = sectionHeadings.services;

  return (
    <Section id="services">
      <AnimatedContent distance={40} duration={0.7}>
        <Eyebrow>{heading.eyebrow}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading.title}
        </h2>
        {heading.body ? (
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            {heading.body}
          </p>
        ) : null}
      </AnimatedContent>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {services.map((service, index) => {
          const Icon = resolveIcon(service.icon);
          return (
            <AnimatedContent
              key={service.title}
              distance={40}
              duration={0.7}
              delay={index * 0.1}
            >
              <div
                className={cn(
                  "h-full rounded-2xl border border-border bg-card p-5",
                  cardHover
                )}
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </AnimatedContent>
          );
        })}
      </div>
    </Section>
  );
}
