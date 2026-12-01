"use client";

import { Briefcase, Clock, Compass, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PROFILE } from "@/data/portfolio";

interface ManilaTimeSnapshot {
  readonly time: string;
  readonly date: string;
}

function formatManilaTime(now: Date): ManilaTimeSnapshot {
  try {
    const time = new Intl.DateTimeFormat("en-PH", {
      timeZone: PROFILE.location.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(now);

    const date = new Intl.DateTimeFormat("en-PH", {
      timeZone: PROFILE.location.timezone,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(now);

    return { time, date };
  } catch {
    return {
      time: "--:--:--",
      date: PROFILE.location.timezoneLabel,
    };
  }
}

export function LocationSection() {
  const [manilaClock, setManilaClock] = useState<ManilaTimeSnapshot | null>(
    null,
  );

  useEffect(() => {
    setManilaClock(formatManilaTime(new Date()));

    const intervalId = window.setInterval(() => {
      setManilaClock(formatManilaTime(new Date()));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="scroll-mt-20 bg-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" sectionId="location">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
            Base &amp; Timezone
          </p>
          <h2
            id="location-heading"
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
          >
            Location &amp; Availability
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <RevealOnScroll direction="left" delayMs={80} sectionId="location">
              <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-gold/60 bg-gradient-to-br from-nude/65 via-cream to-nude/45 p-6 shadow-sm sm:p-8">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 260"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                >
                  <path
                    d="M0 60 H400 M0 130 H400 M0 200 H400 M90 0 V260 M200 0 V260 M310 0 V260"
                    stroke="#C89D54"
                    strokeWidth="0.8"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <path
                    d="M35 215 Q130 140 200 132 T365 55"
                    stroke="#C05A3E"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle
                    cx="200"
                    cy="132"
                    r="38"
                    fill="rgba(200, 157, 84, 0.14)"
                    stroke="#C89D54"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-cream/90 px-3.5 py-1 text-xs font-semibold text-espresso">
                    <Compass className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    <span>{PROFILE.location.coordinatesLabel}</span>
                  </span>
                  <span className="rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-cream">
                    Philippines
                  </span>
                </div>

                <div className="relative my-8 flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-terracotta text-cream shadow-md">
                    <MapPin className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-editorial text-2xl font-semibold text-espresso">
                    {PROFILE.location.shortLabel}
                  </p>
                  <p className="mt-1 text-sm text-warm-taupe">
                    Negros Occidental • Western Visayas
                  </p>
                </div>

                <div className="relative flex items-center justify-between border-t border-gold/40 pt-4 text-xs font-medium text-warm-taupe">
                  <span>Timezone: {PROFILE.location.timezone}</span>
                  <span>{PROFILE.location.timezoneLabel}</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-6">
            <RevealOnScroll direction="right" delayMs={120} sectionId="location">
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="rounded-2xl border border-nude bg-nude/35 p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/50 bg-cream text-terracotta">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                        Address
                      </h3>
                      <p className="mt-1.5 text-base font-medium leading-relaxed text-espresso">
                        {PROFILE.location.fullAddress}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-nude bg-nude/35 p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                      <Clock className="h-4 w-4 text-terracotta" aria-hidden="true" />
                      <span>Local Time ({PROFILE.location.timezoneLabel})</span>
                    </div>
                    <p
                      data-testid="manila-clock"
                      aria-live="off"
                      className="mt-3 font-editorial text-2xl font-semibold tracking-tight text-espresso"
                    >
                      {manilaClock ? manilaClock.time : "Loading..."}
                    </p>
                    <p className="mt-1 text-xs text-warm-taupe">
                      {manilaClock
                        ? `${manilaClock.date} (${PROFILE.location.timezone})`
                        : PROFILE.location.timezone}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gold/60 bg-cream p-6 shadow-xs">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-warm-taupe">
                      <Briefcase className="h-4 w-4 text-terracotta" aria-hidden="true" />
                      <span>Availability</span>
                    </div>
                    <p className="mt-3 font-editorial text-xl font-semibold text-espresso">
                      {PROFILE.location.availability}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-terracotta">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-terracotta"
                      />
                      <span>Open to remote &amp; on-site roles</span>
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
