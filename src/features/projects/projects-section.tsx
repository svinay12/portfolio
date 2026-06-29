"use client";

import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/icons/social-icons";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { Magnetic } from "@/components/interactive/magnetic";
import { TechBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  return (
    <SectionContainer id="projects" ariaLabelledby="projects-heading">
      <Reveal>
        <SectionHeader
          id="projects-heading"
          label="Projects"
          title="Engineering case studies"
          description="Selected work demonstrating architecture, problem-solving, and production delivery."
        />
      </Reveal>

      <div className="space-y-24">
        {projects.map((project, index) => (
          <Reveal key={project.id}>
            <article
              className={`grid grid-cols-1 items-start gap-12 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <span className="text-sm font-medium text-royal-gold">
                  Case Study {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-lg text-royal-blue-light">
                  {project.tagline}
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {project.overview}
                </p>
              </div>

              <InteractiveCard
                className={`space-y-6 rounded-xl border border-border bg-surface/30 p-8 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-wider text-royal-gold">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-wider text-royal-gold">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.solution}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium uppercase tracking-wider text-royal-gold">
                    Highlights
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-royal-purple">—</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="secondary" size="sm">
                        <GitHubIcon size={16} />
                        Source
                      </Button>
                    </a>
                  )}
                  {project.live && (
                    <Magnetic strength={0.2}>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="pointer"
                      >
                        <Button variant="ghost" size="sm">
                          <ExternalLink size={16} />
                          Live Demo
                        </Button>
                      </a>
                    </Magnetic>
                  )}
                </div>
              </InteractiveCard>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
