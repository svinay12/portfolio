"use client";

import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { techStackCategories } from "@/content/achievements";

export function TechStackSection() {
  return (
    <SectionContainer id="tech-stack" ariaLabelledby="tech-stack-heading">
      <Reveal>
        <SectionHeader
          id="tech-stack-heading"
          label="Tech Stack"
          title="Tools of the trade"
          description="The technologies I use to design, build, and ship production software."
        />
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {techStackCategories.map((category) => (
          <Reveal key={category.id}>
            <InteractiveCard
              className="rounded-xl border border-border p-6 transition-colors hover:border-royal-blue/30"
              tilt={false}
            >
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-foreground">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground/80"
                  >
                    <span className="h-1 w-1 rounded-full bg-royal-gold transition-transform duration-300 group-hover:scale-150" />
                    {item}
                  </li>
                ))}
              </ul>
            </InteractiveCard>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
