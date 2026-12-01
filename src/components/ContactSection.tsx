"use client";

import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { GitHubIcon } from "@/components/Icons";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PROFILE } from "@/data/portfolio";

type CopyTarget = "email" | "phone";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

export function ContactSection() {
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<string>("");
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (target: CopyTarget, value: string) => {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      setCopiedTarget(null);
      setCopyFeedback("Clipboard access is unavailable in this browser context.");
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopiedTarget(target);
      setCopyFeedback(
        target === "email"
          ? "Email address copied to clipboard."
          : "Phone number copied to clipboard.",
      );
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedTarget((current) => (current === target ? null : current));
      }, 2200);
    } catch {
      setCopiedTarget(null);
      setCopyFeedback("Clipboard access was blocked by the browser.");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedName(null);
      return;
    }

    const senderName = values.name.trim();
    setSubmittedName(senderName);
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-nude bg-nude/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" sectionId="contact">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
          >
            Contact Me
          </h2>
          <p className="mt-3 max-w-2xl text-base text-warm-taupe">
            Reach out for internship opportunities, entry-level engineering roles,
            or project collaborations.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <RevealOnScroll direction="left" delayMs={80} sectionId="contact">
              <div className="rounded-2xl border border-gold/60 bg-cream p-5 shadow-xs">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                      <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      <span>Email</span>
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1.5 block truncate text-sm font-semibold text-espresso hover:text-terracotta sm:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy("email", PROFILE.email)}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/60 bg-nude/45 px-3.5 py-1.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-nude/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    {copiedTarget === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-gold/60 bg-cream p-5 shadow-xs">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                      <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      <span>Mobile Number</span>
                    </p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="mt-1.5 block text-sm font-semibold text-espresso hover:text-terracotta sm:text-base"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy("phone", PROFILE.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/60 bg-nude/45 px-3.5 py-1.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-nude/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    {copiedTarget === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="sr-only"
              >
                {copyFeedback}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={PROFILE.socials.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-sheen flex items-center justify-between rounded-2xl border border-gold/60 bg-cream p-4 transition-colors hover:border-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                      Facebook
                    </p>
                    <p className="mt-1 text-sm font-semibold text-espresso">
                      {PROFILE.socials.facebookName}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-terracotta" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.socials.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-sheen flex items-center justify-between rounded-2xl border border-gold/60 bg-cream p-4 transition-colors hover:border-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                      GitHub
                    </p>
                    <p className="mt-1 text-sm font-semibold text-espresso">
                      {PROFILE.socials.githubHandle}
                    </p>
                  </div>
                  <GitHubIcon className="h-4 w-4 text-espresso" />
                </a>
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-7">
            <RevealOnScroll direction="right" delayMs={120} sectionId="contact">
              <div className="rounded-2xl border border-gold/60 bg-cream p-6 shadow-sm sm:p-8">
                <h3 className="font-editorial text-2xl font-semibold text-espresso">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-warm-taupe">
                  Fill out the form below to prepare a note for {PROFILE.shortName}.
                </p>

                {submittedName && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 rounded-xl border border-gold bg-nude/50 p-4 text-sm text-espresso"
                  >
                    <p className="font-semibold">
                      Thank you, {submittedName}. Your message has been validated and prepared.
                    </p>
                    <p className="mt-1 text-warm-taupe">
                      You can also reach me directly at{" "}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-semibold text-terracotta underline underline-offset-2"
                      >
                        {PROFILE.email}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={values.name}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, name: event.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Juan Dela Cruz"
                      className="mt-1.5 w-full rounded-xl border border-nude bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-warm-taupe/60 focus:border-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-deep-terracotta"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, email: event.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-nude bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-warm-taupe/60 focus:border-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-deep-terracotta"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, message: event.target.value }))
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      placeholder="Tell me about your project, team, or opportunity..."
                      className="mt-1.5 w-full rounded-xl border border-nude bg-cream px-4 py-2.5 text-sm text-espresso placeholder:text-warm-taupe/60 focus:border-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-deep-terracotta"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="gold-sheen inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-deep-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
