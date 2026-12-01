"use client";

import {
  Award,
  Calendar,
  ExternalLink,
  Hash,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CertificationItem } from "@/data/certifications";
import { PROFILE } from "@/data/portfolio";

export interface CertificationModalProps {
  readonly certification: CertificationItem | null;
  readonly onClose: () => void;
}

function SvgCertificateFallback({
  certification,
}: {
  readonly certification: CertificationItem;
}) {
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label={`${certification.title} certificate preview`}
      className="h-full w-full select-none"
    >
      <rect width="640" height="460" rx="18" fill="#FAF6F0" />
      <rect
        x="16"
        y="16"
        width="608"
        height="428"
        rx="12"
        fill="none"
        stroke="#C89D54"
        strokeWidth="2.5"
      />
      <rect
        x="26"
        y="26"
        width="588"
        height="408"
        rx="8"
        fill="none"
        stroke="#EBD9C8"
        strokeWidth="1.5"
      />

      <text
        x="320"
        y="78"
        textAnchor="middle"
        fill="#C05A3E"
        fontSize="13"
        fontWeight="700"
        letterSpacing="4"
      >
        CERTIFICATE OF COMPLETION
      </text>

      <line
        x1="180"
        y1="96"
        x2="460"
        y2="96"
        stroke="#C89D54"
        strokeWidth="1.5"
      />

      <text
        x="320"
        y="142"
        textAnchor="middle"
        fill="#6E5D55"
        fontSize="14"
      >
        Presented to
      </text>

      <text
        x="320"
        y="186"
        textAnchor="middle"
        fill="#2C221E"
        fontSize="28"
        fontWeight="700"
        fontFamily="Georgia, serif"
      >
        {PROFILE.fullName}
      </text>

      <text
        x="320"
        y="228"
        textAnchor="middle"
        fill="#6E5D55"
        fontSize="14"
      >
        for completing
      </text>

      <text
        x="320"
        y="268"
        textAnchor="middle"
        fill="#2C221E"
        fontSize="21"
        fontWeight="600"
        fontFamily="Georgia, serif"
      >
        {certification.title}
      </text>

      <text
        x="320"
        y="302"
        textAnchor="middle"
        fill="#9E442C"
        fontSize="14"
        fontWeight="600"
      >
        Issued by {certification.issuer}
      </text>

      <circle
        cx="520"
        cy="368"
        r="34"
        fill="#EBD9C8"
        stroke="#C89D54"
        strokeWidth="2.5"
      />
      <circle
        cx="520"
        cy="368"
        r="24"
        fill="none"
        stroke="#C05A3E"
        strokeWidth="1.5"
      />
      <text
        x="520"
        y="373"
        textAnchor="middle"
        fill="#2C221E"
        fontSize="13"
        fontWeight="700"
      >
        {PROFILE.monogram}
      </text>

      <text
        x="72"
        y="364"
        fill="#6E5D55"
        fontSize="12"
      >
        Date: {certification.date}
      </text>
      <text
        x="72"
        y="386"
        fill="#6E5D55"
        fontSize="12"
      >
        Credential ID: {certification.credentialId}
      </text>
    </svg>
  );
}

export function CertificationModal({
  certification,
  onClose,
}: CertificationModalProps) {
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!certification) {
      return;
    }

    setIsZoomed(false);
    setImageError(false);

    const activeElement = document.activeElement;
    previousFocusRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      const firstFocusable = focusableElements[0];
      const lastFocusable = focusableElements[focusableElements.length - 1];
      if (!firstFocusable || !lastFocusable) {
        event.preventDefault();
        return;
      }

      const currentActive = document.activeElement;
      const isInsideDialog =
        currentActive instanceof HTMLElement &&
        dialogRef.current.contains(currentActive);

      if (event.shiftKey) {
        if (!isInsideDialog || currentActive === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        }
      } else if (!isInsideDialog || currentActive === lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;

      const restoreTarget = previousFocusRef.current;
      if (restoreTarget && restoreTarget.isConnected) {
        restoreTarget.focus();
      }
    };
  }, [certification, onClose]);

  if (!certification || typeof document === "undefined") {
    return null;
  }

  const categoryLabel =
    certification.category === "ai" ? "AI & Dev" : "Cybersecurity";
  const showImage = Boolean(certification.image) && !imageError;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso/70 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="certification-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-gold bg-cream shadow-2xl lg:grid-cols-12"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close certificate details"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-nude bg-cream text-espresso shadow-xs transition-colors hover:border-gold hover:bg-nude/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="border-b border-nude bg-nude/45 p-5 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="mb-3 flex items-center justify-between pr-10 lg:pr-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-warm-taupe">
              Certificate Preview
            </span>
            <button
              type="button"
              onClick={() => setIsZoomed((zoomed) => !zoomed)}
              aria-pressed={isZoomed}
              aria-label={isZoomed ? "Zoom out certificate" : "Zoom in certificate"}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-cream px-3 py-1 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-nude/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              {isZoomed ? (
                <>
                  <ZoomOut className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  <span>Reset Zoom</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  <span>Click to Zoom</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsZoomed((zoomed) => !zoomed)}
            aria-pressed={isZoomed}
            aria-label={
              isZoomed
                ? "Reset certificate zoom"
                : "Zoom into certificate preview"
            }
            className={`group relative block max-h-[60vh] w-full overflow-auto rounded-xl border border-gold/50 bg-cream p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
              isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          >
            <div
              data-testid="certificate-zoom-surface"
              data-zoomed={isZoomed ? "true" : "false"}
              className={`origin-top-left transition-all duration-300 ease-out ${
                isZoomed ? "w-[150%]" : "w-full"
              }`}
            >
              {showImage && certification.image ? (
                <img
                  src={certification.image}
                  alt={`${certification.title} certificate`}
                  onError={() => setImageError(true)}
                  className="h-auto w-full rounded-lg object-contain"
                />
              ) : (
                <SvgCertificateFallback certification={certification} />
              )}
            </div>
          </button>
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-nude/50 px-3 py-1 text-xs font-semibold text-terracotta">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{categoryLabel}</span>
            </span>

            <h3
              id="certification-modal-title"
              className="mt-4 pr-6 font-editorial text-2xl font-semibold text-espresso"
            >
              {certification.title}
            </h3>

            <p className="mt-1.5 text-sm font-medium text-warm-taupe">
              {certification.issuer}
            </p>

            <dl className="mt-6 space-y-3 border-y border-nude py-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-warm-taupe">
                  <Calendar className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>Issued</span>
                </dt>
                <dd className="font-semibold text-espresso">{certification.date}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="inline-flex items-center gap-1.5 text-warm-taupe">
                  <Hash className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>Credential ID</span>
                </dt>
                <dd className="font-mono text-xs font-semibold text-espresso">
                  {certification.credentialId}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                Validated Skills
              </h4>
              <ul className="mt-2.5 flex flex-wrap gap-1.5">
                {certification.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-gold/50 bg-nude/40 px-3 py-1 text-xs font-medium text-espresso"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <a
              href={certification.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-sheen inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-deep-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              <span>Verify on Issuer Site</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
