"use client";

import AnimatedContent from "@/components/AnimatedContent";
import Masonry from "@/components/Masonry";
import { Eyebrow, Section } from "@/components/site";
import { galleryItems } from "@/lib/content";

export function Gallery() {
  return (
    <Section id="gallery">
      <AnimatedContent distance={40} duration={0.7}>
        <Eyebrow>{"// gallery"}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          Moments, mockups & machines.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
          Real shots in a staggered wall — hover to zoom, click any tile to open it.
        </p>
      </AnimatedContent>
      <div className="mt-8 min-h-[320px]">
        <Masonry items={[...galleryItems]} />
      </div>
    </Section>
  );
}
