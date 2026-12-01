"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { NAVIGATE_EVENT, prefersReducedMotion } from "@/lib/navigation";

export type RevealDirection = "up" | "left" | "right";

export interface RevealOnScrollProps {
  readonly children: ReactNode;
  readonly direction?: RevealDirection;
  readonly delayMs?: number;
  readonly className?: string;
  readonly sectionId?: string;
}

const DIRECTION_CLASS: Record<RevealDirection, string> = {
  up: "reveal-up",
  left: "reveal-left",
  right: "reveal-right",
};

export function RevealOnScroll({
  children,
  direction = "up",
  delayMs = 0,
  className = "",
  sectionId,
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let rafOne = 0;
    let rafTwo = 0;

    function handleNavigate(event: Event) {
      if (!(event instanceof CustomEvent)) {
        return;
      }

      const detail: unknown = event.detail;
      if (
        typeof detail !== "object" ||
        detail === null ||
        !("sectionId" in detail) ||
        typeof detail.sectionId !== "string"
      ) {
        return;
      }

      const targetId = detail.sectionId;

      const element = containerRef.current;
      if (!element) {
        return;
      }

      const owningSectionId = sectionId ?? element.closest("section")?.id;
      if (owningSectionId !== targetId) {
        return;
      }

      if (prefersReducedMotion()) {
        setIsVisible(true);
        return;
      }

      setIsVisible(false);
      rafOne = window.requestAnimationFrame(() => {
        rafTwo = window.requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    }

    window.addEventListener(NAVIGATE_EVENT, handleNavigate);

    return () => {
      window.removeEventListener(NAVIGATE_EVENT, handleNavigate);
      if (rafOne) {
        window.cancelAnimationFrame(rafOne);
      }
      if (rafTwo) {
        window.cancelAnimationFrame(rafTwo);
      }
    };
  }, [sectionId]);

  const revealClass = DIRECTION_CLASS[direction];
  const visibleClass = isVisible ? "is-visible" : "";
  const combinedClass = [revealClass, visibleClass, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={containerRef}
      className={combinedClass}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
