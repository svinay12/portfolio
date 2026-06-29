"use client";

import { m } from "@/lib/motion";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { TechBadge } from "@/components/ui/badge";
import { skillDomains } from "@/content/skills";
import { staggerContainer, staggerItem } from "@/animations/variants";

export function SkillsSection() {
  return (
    <SectionContainer id="skills" ariaLabelledby="skills-heading">
      <Reveal>
        <SectionHeader
          id="skills-heading"
          label="Skills"
          title="Engineering ecosystem"
          description="Technologies organized by domain — interconnected systems, not isolated tools."
        />
      </Reveal>

      <m.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {skillDomains.map((domain) => (
          <m.article key={domain.id} variants={staggerItem}>
            <InteractiveCard
              className="h-full rounded-xl border border-border bg-surface/20 p-8 transition-all duration-500 hover:bg-surface/40"
            >
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-foreground">
                {domain.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {domain.description}
              </p>
              <ul
                className="mt-6 flex flex-wrap gap-2"
                aria-label={`${domain.title} technologies`}
              >
                {domain.technologies.map((tech) => (
                  <li key={tech}>
                    <TechBadge>{tech}</TechBadge>
                  </li>
                ))}
              </ul>
            </InteractiveCard>
          </m.article>
        ))}
      </m.div>
    </SectionContainer>
  );
}
