"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Check, Mail } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import ElectricBorder from "@/components/ElectricBorder";
import { Eyebrow, Section } from "@/components/site";
import { useContent } from "@/lib/i18n";
import { useCopy } from "@/lib/use-copy";

const EarthHorizon = dynamic(() => import("@/components/EarthHorizon"), {
  ssr: false,
});

export function Contact() {
  const { contact } = useContent().t;
  const { copied, copy } = useCopy();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [showEarth, setShowEarth] = useState(false);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowEarth(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Section
      id="contact"
      background={
        <>
          <div
            ref={sentinelRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          />
          {showEarth ? <EarthHorizon /> : null}
        </>
      }
    >
      <AnimatedContent distance={40} duration={0.7}>
          <ElectricBorder color="#B07D4F" speed={0.6} chaos={0.08} borderRadius={18}>
            <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-8 text-center shadow-[0_0_60px_-20px_#B07D4F] sm:p-12">
              <div className="hero-beam absolute inset-0" />
              <div className="relative">
                <Eyebrow>{contact.eyebrow}</Eyebrow>
                <h2 className="mx-auto mt-3 max-w-md text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                  {contact.title}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                  {contact.body}
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => copy(contact.email)}
                    className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#B07D4F] px-6 text-white transition-all hover:bg-[#be9066] active:scale-95"
                  >
                    <span
                      key={copied ? "copied" : "email"}
                      aria-live="polite"
                      className="inline-flex animate-in items-center gap-2 text-sm font-medium fade-in slide-in-from-bottom-1 duration-200"
                    >
                      {copied ? (
                        <Check className="size-4" />
                      ) : (
                        <Mail className="size-4" />
                      )}
                      {copied ? contact.emailCopied : contact.email}
                    </span>
                  </button>
                  <div className="flex gap-2 font-mono text-xs tracking-widest">
                    <a
                      href={contact.githubUrl}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-foreground"
                    >
                      github
                    </a>
                    <a
                      href={contact.linkedinUrl}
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
