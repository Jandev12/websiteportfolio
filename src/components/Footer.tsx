"use client";

import { Mail } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { GitHubIcon } from "@/components/Icons";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { scrollToSection } from "@/lib/navigation";

export function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-cream/15 pb-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold bg-cream/10 font-editorial text-sm font-semibold text-cream"
              >
                {PROFILE.monogram}
              </span>
              <span className="font-editorial text-xl font-semibold text-cream">
                {PROFILE.fullName}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-nude/85">
              {PROFILE.role} • {PROFILE.location.shortLabel}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.id)}
                    className="text-sm font-medium text-nude transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-nude/75 sm:flex-row sm:items-center">
          <p>&copy; {year} {PROFILE.fullName}. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-nude transition-colors hover:text-gold"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.socials.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-nude transition-colors hover:text-gold"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>{PROFILE.socials.githubHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
