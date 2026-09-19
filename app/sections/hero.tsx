"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { Eyebrow } from "@/components/site";
import CountUp from "@/components/CountUp";
import LogoLoop from "@/components/LogoLoop";
import StarBorder from "@/components/StarBorder";
import TextType from "@/components/TextType";
import { stats, tickerItems } from "@/lib/content";

const tickerLogos = tickerItems.map((t) => ({
  node: (
    <span className="font-mono text-xs tracking-widest text-muted-foreground">
      {t} <span className="ml-6 text-primary">✦</span>
    </span>
  ),
}));

export function Hero() {
  return (
    <section className="hero-beam relative -mx-6 px-6 pt-24 pb-14 sm:pt-32">
      <Eyebrow>{"// hello world — i'm a software engineer"}</Eyebrow>
      <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        I build{" "}
        <TextType
          as="span"
          className="text-primary"
          text={["for the web,", "for the cloud,", "with AI."]}
          typingSpeed={55}
          deletingSpeed={28}
          pauseDuration={1800}
          cursorCharacter="_"
          cursorClassName="text-primary"
        />
      </h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
        Full-stack delivery end to end: polished interfaces, automated
        infrastructure, and LLM features that hold up in production — not just
        in demos.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <StarBorder
          as="a"
          href="#projects"
          color="#B07D4F"
          backgroundColor="#B07D4F"
          textColor="#17100A"
          borderColor="rgba(176, 125, 79, 0.14)"
          className="rounded-full"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            View projects <ArrowRight className="size-4" />
          </span>
        </StarBorder>
        <a
          href="#contact"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-secondary"
        >
          Get in touch
        </a>
      </div>
      <div className="mt-10 -ml-1 opacity-80">
        <LogoLoop
          logos={tickerLogos}
          speed={40}
          gap={24}
          logoHeight={16}
          fadeOut
          ariaLabel="Tech stack ticker"
        />
      </div>
      <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
            <dt className="order-2 mt-1 font-mono text-[11px] tracking-widest text-muted-foreground">
              {s.label}
            </dt>
            <dd className="order-1 text-3xl font-semibold tracking-tight text-primary">
              <CountUp to={s.value} duration={1.6} />
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-widest text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_#B07D4F]" />
          open to work
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-3.5" /> remote-first
        </span>
      </div>
    </section>
  );
}
