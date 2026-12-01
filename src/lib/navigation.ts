export const NAVIGATE_EVENT = "portfolio:navigate";

export interface NavigateEventDetail {
  readonly sectionId: string;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(sectionId: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const target = document.getElementById(sectionId);
  const reduced = prefersReducedMotion();

  if (target) {
    target.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });

    if (!reduced) {
      target.classList.remove("section-arrived");
      // Force layout reflow so re-adding section-arrived replays CSS keyframe animation.
      void target.offsetWidth;
      target.classList.add("section-arrived");
    }
  }

  window.dispatchEvent(
    new CustomEvent<NavigateEventDetail>(NAVIGATE_EVENT, {
      detail: { sectionId },
    }),
  );
}
