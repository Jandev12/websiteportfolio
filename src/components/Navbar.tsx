"use client";

import { Menu, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";
import { scrollToSection } from "@/lib/navigation";

const SCROLL_SPY_SECTIONS = [
  "home",
  "about",
  "projects",
  "certification",
  "location",
  "contact",
] as const;

interface IndicatorGeometry {
  readonly left: number;
  readonly width: number;
}

function mapSectionToNavId(sectionId: string): string {
  if (sectionId === "projects") {
    return "about";
  }
  return sectionId;
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [indicator, setIndicator] = useState<IndicatorGeometry>({
    left: 0,
    width: 0,
  });

  const lastScrollYRef = useRef<number>(0);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const updateIndicator = useCallback((targetId: string) => {
    const activeLink = linkRefs.current[targetId];
    if (!activeLink) {
      return;
    }

    setIndicator({
      left: activeLink.offsetLeft,
      width: activeLink.offsetWidth,
    });
  }, []);

  useEffect(() => {
    updateIndicator(activeId);

    const handleResize = () => {
      updateIndicator(activeId);
    };

    window.addEventListener("resize", handleResize);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined" && navListRef.current) {
      observer = new ResizeObserver(() => {
        updateIndicator(activeId);
      });
      observer.observe(navListRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [activeId, updateIndicator]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const lastY = lastScrollYRef.current;

      if (currentY < 64 || mobileOpen) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      } else if (currentY > lastY + 6 && currentY > 96) {
        setIsVisible(false);
        lastScrollYRef.current = currentY;
      } else if (currentY < lastY - 6) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      }

      let currentSection = "home";
      for (const sectionId of SCROLL_SPY_SECTIONS) {
        const element = document.getElementById(sectionId);
        if (!element) {
          continue;
        }
        const rect = element.getBoundingClientRect();
        if (rect.top <= 160) {
          currentSection = sectionId;
        }
      }

      const mappedNavId = mapSectionToNavId(currentSection);
      setActiveId((previous) =>
        previous === mappedNavId ? previous : mappedNavId,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    if (typeof window.matchMedia === "function") {
      const mediaQuery = window.matchMedia("(min-width: 768px)");
      const handleBreakpointChange = (event: MediaQueryListEvent) => {
        if (event.matches) {
          setMobileOpen(false);
        }
      };

      if (mediaQuery.matches && mobileOpen) {
        setMobileOpen(false);
      }

      mediaQuery.addEventListener("change", handleBreakpointChange);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        mediaQuery.removeEventListener("change", handleBreakpointChange);
      };
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    event.preventDefault();
    setActiveId(targetId);
    setMobileOpen(false);
    setIsVisible(true);
    scrollToSection(targetId);
  };

  return (
    <header
      onFocus={() => setIsVisible(true)}
      className={`fixed inset-x-0 top-0 z-50 border-b border-nude/80 bg-cream/90 backdrop-blur-md transition-transform duration-300 ease-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(event) => handleLinkClick(event, "home")}
          className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold bg-espresso font-editorial text-sm font-semibold tracking-wider text-cream transition-colors group-hover:border-terracotta group-hover:bg-terracotta"
          >
            {PROFILE.monogram}
          </span>
          <span className="font-editorial text-lg font-semibold tracking-tight text-espresso">
            {PROFILE.shortName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul
            ref={navListRef}
            className="relative flex items-center gap-1 pb-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    ref={(node) => {
                      linkRefs.current[link.id] = node;
                    }}
                    href={link.href}
                    onClick={(event) => handleLinkClick(event, link.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                      isActive
                        ? "text-espresso"
                        : "text-warm-taupe hover:text-espresso"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <span
              aria-hidden="true"
              data-testid="nav-gold-indicator"
              className="pointer-events-none absolute bottom-0 h-[2.5px] rounded-full bg-gold transition-all duration-300 ease-out"
              style={{
                left: `${indicator.left}px`,
                width: `${indicator.width}px`,
                opacity: indicator.width > 0 ? 1 : 0,
              }}
            />
          </ul>
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-nude bg-cream text-espresso transition-colors hover:border-gold hover:bg-nude/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`overflow-hidden border-t border-nude/80 bg-cream/95 backdrop-blur-md transition-all duration-300 ease-out md:hidden ${
          mobileOpen
            ? "max-h-96 opacity-100"
            : "pointer-events-none max-h-0 border-t-transparent opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-4 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={(event) => handleLinkClick(event, link.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "border border-gold/60 bg-nude/60 text-espresso"
                        : "text-warm-taupe hover:bg-nude/35 hover:text-espresso"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-gold"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
