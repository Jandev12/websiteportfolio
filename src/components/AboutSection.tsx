"use client";

import {
  Award,
  Download,
  ExternalLink,
  GraduationCap,
  Info,
  X,
} from "lucide-react";
import { useState, type MouseEvent } from "react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PROFILE } from "@/data/portfolio";

type ResumeAction = "download" | "view";

export function AboutSection() {
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);
  const [checkingResume, setCheckingResume] = useState<boolean>(false);

  const handleResumeAction = async (
    event: MouseEvent<HTMLAnchorElement>,
    action: ResumeAction,
  ) => {
    event.preventDefault();
    if (checkingResume) {
      return;
    }

    setCheckingResume(true);
    setResumeNotice(null);

    try {
      const response = await fetch(PROFILE.resumeUrl, { method: "HEAD" });
      const contentType = response.headers.get("content-type") ?? "";
      const isValidPdf =
        response.ok && !contentType.toLowerCase().includes("text/html");

      if (!isValidPdf) {
        setResumeNotice(
          `Resume PDF is currently a placeholder. Add your PDF file at public${PROFILE.resumeUrl} to enable ${
            action === "download" ? "downloading" : "viewing"
          }.`,
        );
        return;
      }

      if (action === "download") {
        const tempLink = document.createElement("a");
        tempLink.href = PROFILE.resumeUrl;
        tempLink.download = PROFILE.resumeFileName;
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
      } else {
        const openedWindow = window.open(
          PROFILE.resumeUrl,
          "_blank",
          "noopener,noreferrer",
        );
        if (!openedWindow) {
          setResumeNotice(
            `Your browser blocked opening a new tab. Use Download Resume (PDF) or open ${PROFILE.resumeUrl} directly.`,
          );
        }
      }
    } catch {
      setResumeNotice(
        `Resume PDF could not be loaded yet. Place your PDF at public${PROFILE.resumeUrl} to enable ${
          action === "download" ? "downloading" : "viewing"
        }.`,
      );
    } finally {
      setCheckingResume(false);
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-y border-nude bg-nude/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" sectionId="about">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
          >
            Engineering foundations with a security mindset
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <RevealOnScroll direction="up" delayMs={80} sectionId="about">
              <div className="space-y-4 text-base leading-relaxed text-espresso/90">
                {PROFILE.bioParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delayMs={140} sectionId="about">
              <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-taupe">
                  Technical Stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {PROFILE.techStack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-gold/50 bg-cream px-3.5 py-1.5 text-sm font-medium text-espresso shadow-2xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delayMs={200} sectionId="about">
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  onClick={(event) => handleResumeAction(event, "download")}
                  aria-busy={checkingResume}
                  className="gold-sheen inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-deep-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => handleResumeAction(event, "view")}
                  aria-busy={checkingResume}
                  className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:border-gold hover:bg-cream/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <ExternalLink className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>View Resume</span>
                </a>
              </div>

              {resumeNotice && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-gold bg-cream px-4 py-3 text-sm text-espresso shadow-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                      aria-hidden="true"
                    />
                    <p>{resumeNotice}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResumeNotice(null)}
                    aria-label="Dismiss resume notice"
                    className="rounded-md p-1 text-warm-taupe transition-colors hover:bg-nude/50 hover:text-espresso"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-5">
            <RevealOnScroll direction="right" delayMs={120} sectionId="about">
              <div className="rounded-2xl border border-gold/60 bg-cream p-6 shadow-sm sm:p-8">
                <h3 className="font-editorial text-xl font-semibold text-espresso">
                  Academic &amp; Community Highlights
                </h3>
                <div className="mt-6 space-y-6">
                  {PROFILE.highlights.map((highlight, index) => {
                    const Icon = index === 0 ? GraduationCap : Award;
                    return (
                      <div
                        key={highlight.title}
                        className="flex items-start gap-4 border-b border-nude pb-5 last:border-b-0 last:pb-0"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-nude/60 text-terracotta">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-espresso">
                            {highlight.title}
                          </h4>
                          <p className="text-xs font-medium uppercase tracking-wider text-terracotta">
                            {highlight.subtitle}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-warm-taupe">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
