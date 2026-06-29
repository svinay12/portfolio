"use client";

import Link from "next/link";
import { m } from "@/lib/motion";
import { ArrowDown, Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/social-icons";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer, staggerItem } from "@/animations/variants";
import { Magnetic } from "@/components/interactive/magnetic";
import { EngineeringCore } from "./engineering-core";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center pt-16"
    >
      <div className="mx-auto grid w-full max-w-[var(--container-max)] grid-cols-1 items-center gap-12 px-6 md:px-8 lg:grid-cols-2 lg:gap-16">
        <m.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="order-2 lg:order-1"
        >
          <m.p
            variants={staggerItem}
            className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-royal-gold"
          >
            {siteConfig.heroLabel}
          </m.p>

          <m.h1
            variants={staggerItem}
            className="font-[family-name:var(--font-syne)] text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {siteConfig.name.split(" ")[0]}{" "}
            <span className="gradient-text">
              {siteConfig.name.split(" ")[1]}
            </span>
          </m.h1>

          <m.p
            variants={staggerItem}
            className="mt-4 text-xl font-medium text-muted-foreground md:text-2xl"
          >
            {siteConfig.role}
          </m.p>

          <m.p
            variants={staggerItem}
            className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {siteConfig.tagline} Proficient across the full stack — from RESTful
            APIs and microservices to React interfaces and AWS deployments.
          </m.p>

          <m.div
            variants={staggerItem}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link href="#projects">
                <Button size="lg">View Work</Button>
              </Link>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link href="#contact">
                <Button variant="secondary" size="lg">
                  Start a Conversation
                </Button>
              </Link>
            </Magnetic>
          </m.div>

          <m.div
            variants={staggerItem}
            className="mt-10 flex items-center gap-5"
          >
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <LinkedInIcon size={20} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail size={20} />
            </a>
          </m.div>
        </m.div>

        <m.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="order-1 flex justify-center lg:order-2"
        >
          <EngineeringCore />
        </m.div>
      </div>

      <m.a
        href="#philosophy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll to engineering philosophy"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <m.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </m.div>
      </m.a>
    </section>
  );
}
