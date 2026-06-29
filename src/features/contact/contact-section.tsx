"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Clock, CheckCircle, Phone } from "lucide-react";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/layout/section-container";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <SectionContainer id="contact" ariaLabelledby="contact-heading">
      <Reveal>
        <SectionHeader
          id="contact-heading"
          label="Contact"
          title="Let's build something meaningful"
          description="Open to full-time roles, contract work, and ambitious projects. I respond thoughtfully — usually within 24 hours."
        />
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="space-y-8">
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-semibold text-foreground">
                Get in touch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Whether you&apos;re hiring, collaborating, or exploring an idea — I&apos;d like to hear from you.
              </p>
            </div>

            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={16} className="shrink-0 text-royal-gold" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={16} className="shrink-0 text-royal-gold" />
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-foreground"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={16} className="shrink-0 text-royal-gold" />
                {siteConfig.location}
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Clock size={16} className="shrink-0 text-royal-gold" />
                {siteConfig.responseTime}
              </li>
            </ul>

            <div className="rounded-lg border border-royal-gold/20 bg-royal-gold/5 p-4">
              <p className="text-sm font-medium text-royal-gold">
                {siteConfig.availability}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Preferred: {siteConfig.preferredContact}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-3">
          {submitted ? (
            <div
              className="flex flex-col items-center justify-center rounded-xl border border-border bg-surface/30 p-12 text-center"
              role="status"
            >
              <CheckCircle className="text-royal-gold" size={48} />
              <h3 className="mt-4 font-[family-name:var(--font-syne)] text-xl font-semibold text-foreground">
                Message received
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Thank you for reaching out. I&apos;ll get back to you soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-xl border border-border bg-surface/30 p-8"
              noValidate
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted focus:border-royal-blue focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted focus:border-royal-blue focus:outline-none"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted focus:border-royal-blue focus:outline-none"
                  placeholder="Project inquiry, job opportunity..."
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted focus:border-royal-blue focus:outline-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </SectionContainer>
  );
}
