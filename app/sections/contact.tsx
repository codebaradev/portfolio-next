"use client";

import { Mail } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import ElectricBorder from "@/components/ElectricBorder";
import StarBorder from "@/components/StarBorder";
import { Eyebrow, Section } from "@/components/site";

export function Contact() {
  return (
    <Section id="contact">
      <AnimatedContent distance={40} duration={0.7}>
        <ElectricBorder color="#B07D4F" speed={0.6} chaos={0.08} borderRadius={18}>
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-8 text-center shadow-[0_0_60px_-20px_#B07D4F] sm:p-12">
            <div className="hero-beam absolute inset-0" />
            <div className="relative">
              <Eyebrow>{"// contact"}</Eyebrow>
              <h2 className="mx-auto mt-3 max-w-md text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Have something to build, automate, or augment?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                One email, fast reply. Share the problem — I&apos;ll bring the
                shortest path to done.
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <StarBorder
                  as="a"
                  href="mailto:hello@example.com"
                  color="#B07D4F"
                  backgroundColor="#B07D4F"
                  textColor="#17100A"
                  borderColor="rgba(176, 125, 79, 0.14)"
                  className="rounded-full"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-medium">
                    <Mail className="size-4" /> hello@example.com
                  </span>
                </StarBorder>
                <div className="flex gap-2 font-mono text-xs tracking-widest">
                  <a
                    href="https://github.com"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                  >
                    github
                  </a>
                  <a
                    href="https://linkedin.com"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                  >
                    linkedin
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ElectricBorder>
      </AnimatedContent>
    </Section>
  );
}
