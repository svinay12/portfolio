"use client";

import { m } from "@/lib/motion";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { TechBadge } from "@/components/ui/badge";
import { experiences } from "@/content/experience";

export function ExperienceSection() {
  return (
    <SectionContainer id="experience" ariaLabelledby="experience-heading">
      <Reveal>
        <SectionHeader
          id="experience-heading"
          label="Experience"
          title="Professional journey"
          description="Growth through challenges — each role building on the last."
        />
      </Reveal>

      <div className="relative space-y-16">
        <div
          aria-hidden="true"
          className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-royal-blue via-royal-purple to-transparent md:block"
        />

        {experiences.map((exp, index) => (
          <Reveal key={exp.id}>
            <article className="relative md:pl-16">
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-2 hidden h-3 w-3 rounded-full border-2 border-royal-gold bg-background md:block"
              />

              <InteractiveCard className="rounded-xl border border-border bg-surface/30 p-8 transition-colors hover:bg-surface/50">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-[family-name:var(--font-syne)] text-xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-royal-blue-light">{exp.company}</p>
                  </div>
                  <time className="text-sm text-muted-foreground">{exp.period}</time>
                </div>

                <p className="mt-4 text-muted-foreground">{exp.summary}</p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-medium uppercase tracking-wider text-royal-gold">
                      Key Contributions
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {exp.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-royal-purple">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium uppercase tracking-wider text-royal-gold">
                      Challenges Solved
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {exp.challenges.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm text-muted-foreground"
                        >
                          <span className="text-royal-purple">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>

                <m.p
                  className="mt-6 border-t border-border pt-4 text-sm font-medium text-foreground"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  Impact: {exp.impact}
                </m.p>
              </InteractiveCard>

              {index < experiences.length - 1 && (
                <div className="mt-8 h-px w-full bg-border md:hidden" />
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
