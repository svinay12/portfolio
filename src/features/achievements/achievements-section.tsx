"use client";

import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { achievements } from "@/content/achievements";

export function AchievementsSection() {
  return (
    <SectionContainer id="achievements" ariaLabelledby="achievements-heading">
      <Reveal>
        <SectionHeader
          id="achievements-heading"
          label="Achievements"
          title="Milestones & impact"
          description="Measurable outcomes from years of building production software."
        />
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((achievement) => (
          <Reveal key={achievement.id}>
            <InteractiveCard
              className="rounded-xl border border-border bg-surface/20 p-8 transition-all hover:border-royal-gold/30"
              tilt={false}
            >
              <time className="text-sm font-medium text-royal-gold">
                {achievement.year}
              </time>
              <h3 className="mt-3 font-[family-name:var(--font-syne)] text-xl font-semibold text-foreground">
                {achievement.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {achievement.description}
              </p>
            </InteractiveCard>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
