"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Eyebrow } from "@/components/site";
import LogoLoop from "@/components/LogoLoop";
import { useContent } from "@/lib/i18n";
import { resolveIcon } from "@/lib/icons";

// Load the WebGL background only on capable desktop viewports.
const PixelBlast = dynamic(() => import("@/components/PixelBlast"), {
  ssr: false,
});

export function Hero() {
  const { hero, profile, services, tickerItems } = useContent().t;
  const [showPixelBlast, setShowPixelBlast] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 769px) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setShowPixelBlast(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const tickerLogos = tickerItems.map((t) => ({
    node: (
      <img
        src={`https://cdn.simpleicons.org/${t.slug}`}
        alt={t.name}
        title={t.name}
        loading="lazy"
        decoding="async"
        className="size-4 shrink-0"
      />
    ),
  }));

  return (
    <section className="hero-beam relative w-full overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {showPixelBlast ? (
          <PixelBlast
            color="#B07D4F"
            pixelSize={4}
            patternScale={2}
            patternDensity={1}
            speed={0.5}
            edgeFade={0.5}
            transparent
            antialias={false}
            className="opacity-60"
          />
        ) : null}
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-4xl flex-col justify-center px-6 py-16 sm:py-24">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h1 className="mt-3 max-w-3xl text-lg font-semibold tracking-tight sm:mt-4 sm:text-3xl lg:text-4xl">
                {hero.titlePrefix}{" "}
                <span className="text-primary">{hero.words.join(" ")}</span>
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-widest text-muted-foreground sm:mt-4">
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-primary shadow-[0_0_12px_2px_#B07D4F]" />
                  {hero.status}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" /> {hero.location}
                </span>
              </div>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:mt-6 sm:text-base sm:leading-7">
                {hero.intro}
              </p>
              <div className="mt-5 flex flex-row gap-2 sm:mt-8 sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#B07D4F] px-4 text-sm text-white hover:bg-[#be9066] sm:h-11 sm:flex-none sm:px-6"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-medium">
                    {hero.primaryCta} <ArrowRight className="size-4" />
                  </span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-border px-4 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-secondary sm:h-11 sm:flex-none sm:px-6"
                >
                  {hero.secondaryCta}
                </a>
              </div>
            </div>

            <div className="relative size-[120px] justify-self-center sm:size-[280px] lg:justify-self-end">
              <div className="absolute inset-3 overflow-hidden rounded-full border border-border bg-card sm:inset-5">
                <img
                  src={profile.image}
                  alt={profile.alt}
                  width={240}
                  height={240}
                  decoding="async"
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
                      <span className="flex size-7 items-center justify-center rounded-full border border-border bg-card text-primary motion-safe:animate-[spin_18s_linear_infinite] motion-safe:[animation-direction:reverse] sm:size-10">
                        <Icon className="size-3 sm:size-4" />
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <div className="mt-6 -ml-1 opacity-80 sm:mt-10">
              <LogoLoop
                logos={tickerLogos}
                speed={40}
                gap={40}
                logoHeight={24}
                fadeOut
                ariaLabel="Tech stack ticker"
              />
            </div>
            <ul className="mt-6 grid gap-2 sm:mt-8 sm:grid-cols-3 sm:gap-4">
              {services.map((service) => {
                const Icon = resolveIcon(service.icon);
                return (
                  <li
                    key={service.title}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2.5 sm:px-4 sm:py-3"
                  >
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-primary sm:size-9">
                      <Icon className="size-4" />
                    </span>
                    <span className="text-sm font-semibold tracking-tight sm:text-base">
                      {service.title}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
