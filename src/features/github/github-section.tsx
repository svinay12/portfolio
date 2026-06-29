"use client";

import { GitPullRequest, Code2, Users } from "lucide-react";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { InteractiveCard } from "@/components/interactive/interactive-card";
import { Magnetic } from "@/components/interactive/magnetic";
import { siteConfig } from "@/config/site";
import { githubStats } from "@/content/achievements";
import { Button } from "@/components/ui/button";
import { LinkedInIcon } from "@/components/icons/social-icons";

export function GithubSection() {
  return (
    <SectionContainer id="github" ariaLabelledby="github-heading">
      <Reveal>
        <SectionHeader
          id="github-heading"
          label="Professional"
          title="Development practices & impact"
          description="Consistent delivery through code reviews, collaboration, and production-grade backend engineering."
        />
      </Reveal>

      <Reveal>
        <div className="rounded-xl border border-border bg-surface/30 p-8 md:p-12">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {githubStats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="font-[family-name:var(--font-syne)] text-3xl font-bold text-foreground md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <InteractiveCard className="flex items-start gap-4 rounded-lg border border-border bg-surface/50 p-6" tilt={false}>
              <GitPullRequest className="mt-1 shrink-0 text-royal-gold" size={20} />
              <div>
                <h3 className="font-medium text-foreground">Code Reviews</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Regular PR reviews across HRMS, Sura360, and Hanat — enforcing
                  quality standards and best practices.
                </p>
              </div>
            </InteractiveCard>
            <InteractiveCard className="flex items-start gap-4 rounded-lg border border-border bg-surface/50 p-6" tilt={false}>
              <Code2 className="mt-1 shrink-0 text-royal-purple" size={20} />
              <div>
                <h3 className="font-medium text-foreground">API Engineering</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  RESTful APIs with Joi validation, RBAC, microservices, and
                  real-time features via Socket.io.
                </p>
              </div>
            </InteractiveCard>
            <InteractiveCard className="flex items-start gap-4 rounded-lg border border-border bg-surface/50 p-6" tilt={false}>
              <Users className="mt-1 shrink-0 text-royal-blue-light" size={20} />
              <div>
                <h3 className="font-medium text-foreground">Cross-Team Collaboration</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Agile delivery with frontend and backend teams — meeting
                  sprint deadlines across multiple client projects.
                </p>
              </div>
            </InteractiveCard>
          </div>

          <div className="mt-10 flex justify-center md:justify-start">
            <Magnetic>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
              >
                <Button size="lg">
                  <LinkedInIcon size={18} />
                  Connect on LinkedIn
                </Button>
              </a>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </SectionContainer>
  );
}
