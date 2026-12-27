"use client";

import AnimatedContent from "@/components/AnimatedContent";
import Masonry from "@/components/Masonry";
import { Eyebrow, Section } from "@/components/site";
import { useContent } from "@/lib/i18n";

export function Gallery() {
  const { galleryItems, sectionHeadings } = useContent().t;
  return (
    <Section id="gallery">
      <AnimatedContent distance={40} duration={0.7}>
        <Eyebrow>{sectionHeadings.gallery.eyebrow}</Eyebrow>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {sectionHeadings.gallery.title}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
          {sectionHeadings.gallery.body}
        </p>
      </AnimatedContent>
      <div className="mt-8 min-h-[320px]">
        <Masonry items={[...galleryItems]} />
      </div>
    </Section>
  );
}
