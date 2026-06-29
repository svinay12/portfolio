"use client";

import dynamic from "next/dynamic";
import { PageContainer } from "@/components/layout/section-container";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CursorSpotlight } from "@/components/interactive/cursor-spotlight";
import { ScrollProgress } from "@/components/interactive/scroll-progress";
import {
  AuroraBackground,
  GridBackground,
  NoiseOverlay,
} from "@/components/background/background-effects";

const LoadingScreen = dynamic(
  () =>
    import("@/components/loading/loading-screen").then((m) => m.LoadingScreen),
  { ssr: false }
);

const CustomCursor = dynamic(
  () =>
    import("@/components/cursor/custom-cursor").then((m) => m.CustomCursor),
  { ssr: false }
);

const HeroSection = dynamic(
  () => import("@/features/hero/hero-section").then((m) => m.HeroSection)
);

const PhilosophySection = dynamic(
  () =>
    import("@/features/philosophy/philosophy-section").then(
      (m) => m.PhilosophySection
    )
);

const AboutSection = dynamic(
  () => import("@/features/about/about-section").then((m) => m.AboutSection)
);

const SkillsSection = dynamic(
  () => import("@/features/skills/skills-section").then((m) => m.SkillsSection)
);

const ExperienceSection = dynamic(
  () =>
    import("@/features/experience/experience-section").then(
      (m) => m.ExperienceSection
    )
);

const ProjectsSection = dynamic(
  () =>
    import("@/features/projects/projects-section").then(
      (m) => m.ProjectsSection
    )
);

const GithubSection = dynamic(
  () =>
    import("@/features/github/github-section").then((m) => m.GithubSection)
);

const TechStackSection = dynamic(
  () =>
    import("@/features/tech-stack/tech-stack-section").then(
      (m) => m.TechStackSection
    )
);

const AchievementsSection = dynamic(
  () =>
    import("@/features/achievements/achievements-section").then(
      (m) => m.AchievementsSection
    )
);

const ContactSection = dynamic(
  () =>
    import("@/features/contact/contact-section").then((m) => m.ContactSection)
);

export function HomePageContent() {
  return (
    <PageContainer>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <CursorSpotlight />
      <GridBackground />
      <AuroraBackground />
      <NoiseOverlay />
      <Header />
      <main id="main-content">
        <HeroSection />
        <PhilosophySection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <GithubSection />
        <TechStackSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <Footer />
    </PageContainer>
  );
}
