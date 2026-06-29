import Link from "next/link";
import { Mail } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/social-icons";
import { siteConfig } from "@/config/site";
import { navigationItems } from "@/config/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border py-12">
      <div className="mx-auto max-w-[var(--container-max)] px-6 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-syne)] text-lg font-semibold text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {siteConfig.role}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {siteConfig.location}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Send email"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
