"use client";

import { ArrowRight, Mail, Sparkles } from "lucide-react";
import type { MouseEvent } from "react";
import { GitHubIcon } from "@/components/Icons";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PROFILE } from "@/data/portfolio";
import { scrollToSection } from "@/lib/navigation";

export function HeroSection() {
  const handleSectionAnchor = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 overflow-hidden bg-cream pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-nude/50 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <RevealOnScroll direction="up" sectionId="home">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-nude/45 px-4 py-1.5 text-xs font-semibold tracking-wide text-espresso sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{PROFILE.role}</span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delayMs={80} sectionId="home">
            <h1
              id="hero-heading"
              className="mt-6 font-editorial text-4xl font-semibold tracking-tight text-espresso sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              {PROFILE.fullName}
            </h1>
            <p className="mt-3 font-editorial text-xl italic text-terracotta sm:text-2xl">
              {PROFILE.headline}
            </p>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delayMs={150} sectionId="home">
            <p className="mt-5 max-w-xl text-base leading-relaxed text-warm-taupe sm:text-lg">
              {PROFILE.intro}
            </p>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delayMs={220} sectionId="home">
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(event) => handleSectionAnchor(event, "projects")}
                className="gold-sheen inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-deep-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onClick={(event) => handleSectionAnchor(event, "contact")}
                className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:border-gold hover:bg-nude/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                <Mail className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PROFILE.socials.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-nude/35 px-4 py-3 text-sm font-medium text-espresso transition-colors hover:border-terracotta hover:bg-nude/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                aria-label={`Visit ${PROFILE.socials.githubUsername} on GitHub`}
              >
                <GitHubIcon className="h-4 w-4 text-espresso" />
                <span>{PROFILE.socials.githubUsername}</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>

        <div className="lg:col-span-5">
          <RevealOnScroll direction="right" delayMs={140} sectionId="home">
            <div className="relative mx-auto max-w-sm">
              <div className="relative overflow-hidden rounded-3xl border-2 border-espresso/15 bg-cream shadow-lg">
                <div className="flex items-center justify-between bg-espresso px-5 py-3 text-xs text-cream">
                  <span className="font-editorial font-semibold tracking-wider">
                    {PROFILE.monogram} &bull; PORTFOLIO ID
                  </span>
                  <span className="rounded-full bg-terracotta px-2.5 py-0.5 text-xs font-semibold text-cream">
                    BSIT 4th Yr
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-gold bg-cream shadow-xs">
                      {PROFILE.profileImage ? (
                        <img
                          src={PROFILE.profileImage}
                          alt={PROFILE.fullName}
                          className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-espresso">
                          <span className="font-editorial text-2xl font-semibold tracking-wider text-cream">
                            {PROFILE.monogram}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                        Binalbagan, PH
                      </p>
                      <p className="mt-1 font-editorial text-xl font-semibold leading-snug text-espresso">
                        {PROFILE.shortName}
                      </p>
                      <p className="mt-1 text-xs font-medium text-warm-taupe">
                        {PROFILE.socials.githubHandle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-nude pt-4 text-center">
                    <div className="rounded-xl border border-gold/45 bg-nude/30 px-2 py-2.5">
                      <p className="text-xs font-semibold text-espresso">Web</p>
                      <p className="mt-0.5 text-[11px] text-warm-taupe">Full-Stack</p>
                    </div>
                    <div className="rounded-xl border border-gold/45 bg-nude/30 px-2 py-2.5">
                      <p className="text-xs font-semibold text-espresso">Mobile</p>
                      <p className="mt-0.5 text-[11px] text-warm-taupe">Android</p>
                    </div>
                    <div className="rounded-xl border border-gold/45 bg-nude/30 px-2 py-2.5">
                      <p className="text-xs font-semibold text-espresso">Security</p>
                      <p className="mt-0.5 text-[11px] text-warm-taupe">Python/Net</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
