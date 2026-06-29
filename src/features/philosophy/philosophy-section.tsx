"use client";

import { m } from "@/lib/motion";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { philosophyPrinciples } from "@/content/philosophy";
import { staggerContainer, staggerItem } from "@/animations/variants";

export function PhilosophySection() {
  return (
    <SectionContainer id="philosophy" ariaLabelledby="philosophy-heading">
      <Reveal>
        <SectionHeader
          id="philosophy-heading"
          label="Engineering Philosophy"
          title="How I think about building software"
          description="Principles that guide every architectural decision, code review, and product delivery."
        />
      </Reveal>

      <m.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {philosophyPrinciples.map((principle, index) => (
          <m.article key={principle.id} variants={staggerItem}>
            <InteractiveCard
              className="h-full rounded-xl border border-border bg-surface/30 p-8 transition-colors hover:bg-surface/50"
            >
              <span className="font-[family-name:var(--font-syne)] text-5xl font-bold text-royal-gold/20">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-syne)] text-xl font-semibold text-foreground">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {principle.description}
              </p>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-royal-blue to-royal-purple transition-all duration-500 group-hover:w-full" />
            </InteractiveCard>
          </m.article>
        ))}
      </m.div>
    </SectionContainer>
  );
}
