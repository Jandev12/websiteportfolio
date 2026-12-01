"use client";

import { Award, Calendar, Eye, ShieldCheck } from "lucide-react";
import { useCallback, useState } from "react";
import { CertificationModal } from "@/components/CertificationModal";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  CERTIFICATIONS,
  CERTIFICATION_CATEGORIES,
  type CertificationFilter,
  type CertificationItem,
} from "@/data/certifications";

export function CertificationSection() {
  const [activeFilter, setActiveFilter] = useState<CertificationFilter>("all");
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null,
  );

  const filteredCertifications =
    activeFilter === "all"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === activeFilter);

  const handleCloseModal = useCallback(() => {
    setSelectedCert(null);
  }, []);

  return (
    <section
      id="certification"
      aria-labelledby="certification-heading"
      className="scroll-mt-20 border-y border-nude bg-nude/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" sectionId="certification">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Credentials &amp; Training
              </p>
              <h2
                id="certification-heading"
                className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
              >
                Certifications
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter certifications by category"
              className="flex flex-wrap gap-2"
            >
              {CERTIFICATION_CATEGORIES.map((category) => {
                const isSelected = activeFilter === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveFilter(category.id)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:text-sm ${
                      isSelected
                        ? "border-terracotta bg-terracotta text-cream shadow-xs"
                        : "border-gold/60 bg-cream text-espresso hover:border-terracotta hover:bg-cream/85"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCertifications.map((cert, index) => {
            const isSecurity = cert.category === "security";
            const CategoryIcon = isSecurity ? ShieldCheck : Award;
            const categoryText = isSecurity ? "Cybersecurity" : "AI & Dev";

            return (
              <RevealOnScroll
                key={cert.id}
                direction="up"
                delayMs={index * 70}
                sectionId="certification"
                className="h-full"
              >
                <article className="gold-sheen flex h-full flex-col justify-between rounded-2xl border border-gold/60 bg-cream p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-nude/50 px-3 py-1 text-xs font-semibold text-terracotta">
                        <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{categoryText}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-warm-taupe">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{cert.date}</span>
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-xl font-semibold text-espresso">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-warm-taupe">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 font-mono text-xs text-warm-taupe/90">
                      ID: {cert.credentialId}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-nude bg-nude/35 px-2.5 py-1 text-xs font-medium text-espresso"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-nude pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-espresso/20 bg-cream px-4 py-2.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Inspect Certificate</span>
                    </button>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      <CertificationModal
        certification={selectedCert}
        onClose={handleCloseModal}
      />
    </section>
  );
}
