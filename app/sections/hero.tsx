"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { Eyebrow } from "@/components/site";
import CountUp from "@/components/CountUp";
import PixelBlast from "@/components/PixelBlast";
import LogoLoop from "@/components/LogoLoop";
import StarBorder from "@/components/StarBorder";
import TextType from "@/components/TextType";
import { useContent } from "@/lib/i18n";
import { resolveIcon } from "@/lib/icons";

export function Hero() {
  const { hero, profile, stats, tickerItems } = useContent().t;
  const tickerLogos = tickerItems.map((t) => ({
    node: (
      <img
        src={`https://cdn.simpleicons.org/${t.slug}`}
        alt={t.name}
        title={t.name}
        loading="lazy"
        className="size-4 shrink-0"
      />
    ),
  }));
  return (
    <section className="hero-beam relative -mx-6 overflow-hidden px-6 pt-24 pb-14 sm:pt-32">
      <div aria-hidden className="absolute inset-0">
        <PixelBlast
          color="#B07D4F"
          pixelSize={4}
          patternScale={2}
          patternDensity={1}
          speed={0.5}
          edgeFade={0.5}
          transparent
          className="opacity-60"
        />
      </div>
      <div className="relative">
      <Eyebrow>{hero.eyebrow}</Eyebrow>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
      <h1 className="mt-4 max-w-2xl text-2xl font-semibold tracking-tight text-balance sm:text-5xl">
  {hero.titlePrefix}{" "}
  <TextType
    as="span"
    className="text-primary"
    text={hero.words}
    typingSpeed={55}
    deletingSpeed={28}
    pauseDuration={1800}
    cursorCharacter="_"
    cursorClassName="text-primary"
  />
</h1>
      <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
        {hero.intro}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href="#projects"
          className="rounded-full bg-[#B07D4F] text-white inline-flex items-center justify-center h-11 px-6 hover:bg-[#be9066]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            {hero.primaryCta} <ArrowRight className="size-4" />
          </span>
        </a>
        <a
          href="#contact"
          className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-secondary"
        >
          {hero.secondaryCta}
        </a>
      </div>
        </div>
        <div className="hidden justify-self-center sm:block lg:justify-self-end">
          <div className="relative size-[280px]">
            <div className="absolute inset-5 overflow-hidden rounded-full border border-border">
              <img
                src={profile.image}
                alt={profile.alt}
                width={240}
                height={240}
                className="h-full w-full object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute inset-0 motion-safe:animate-[spin_18s_linear_infinite]"
            >
              <div className="absolute inset-0 rounded-full border border-dashed border-primary/40" />
              {[
                "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "top-[72%] left-[7%] -translate-x-1/2 -translate-y-1/2",
                "top-[72%] left-[93%] -translate-x-1/2 -translate-y-1/2",
              ].map((pos, i) => {
                const Icon = resolveIcon(hero.orbitIcons[i % hero.orbitIcons.length]);
                return (
                  <span key={pos} className={`absolute ${pos}`}>
                    <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-primary motion-safe:animate-[spin_18s_linear_infinite] motion-safe:[animation-direction:reverse]">
                      <Icon className="size-4" />
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 -ml-1 opacity-80">
        <LogoLoop
          logos={tickerLogos}
          speed={40}
          gap={40}
          logoHeight={24}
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
          {hero.status}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-3.5" /> {hero.location}
        </span>
      </div>
      </div>
    </section>
  );
}
