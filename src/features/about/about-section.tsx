"use client";

import { m } from "@/lib/motion";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { aboutChapters } from "@/content/about";
import { slideInLeft, slideInRight } from "@/animations/variants";

export function AboutSection() {
  return (
    <SectionContainer id="about" ariaLabelledby="about-heading">
      <Reveal>
        <SectionHeader
          id="about-heading"
          label="About"
          title="The story behind the engineer"
          description="A journey from curiosity to craftsmanship — building software that matters."
        />
      </Reveal>

      <div className="space-y-24">
        {aboutChapters.map((chapter, index) => {
          const isEven = index % 2 === 0;
          const Variant = isEven ? slideInLeft : slideInRight;

          return (
            <Reveal key={chapter.id} variants={Variant}>
              <article className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <span className="text-sm font-medium text-royal-gold">
                    Chapter {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-semibold text-foreground md:text-3xl">
                    {chapter.title}
                  </h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {chapter.content}
                  </p>
                  <m.div
                    className="mt-6 h-px w-24 bg-gradient-to-r from-royal-blue to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{ transformOrigin: "left" }}
                  />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}
