"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import TransitionLink from "./TransitionLink";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ──── Animated Sun/Moon toggle ──── */
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-11 h-11 rounded-full transition-colors hover:bg-[var(--surface-1)]"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="moon"
            className="w-[18px] h-[18px] text-[var(--muted)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </motion.svg>
        ) : (
          <motion.svg
            key="sun"
            className="w-[18px] h-[18px] text-[var(--muted)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            initial={{ rotate: 90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: -90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </motion.svg>
        )}
      </AnimatePresence>
    </button>
  );
}

/* ──── Nav model (module scope so it is a stable reference) ──── */
interface NavLinkItem {
  label: string;
  href: string;
  /** Present for in-page anchors on the home page */
  sectionId?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.sectionId).filter((id): id is string => Boolean(id));

/* Page links get a cross-fade view transition; hash links just scroll */
function NavAnchor({
  link,
  className,
  onClick,
  children,
}: {
  link: NavLinkItem;
  className: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (link.sectionId) {
    return (
      <Link href={link.href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <TransitionLink href={link.href} transitionType="nav-lateral" className={className} onClick={onClick}>
      {children}
    </TransitionLink>
  );
}

/* ──── Active section tracking hook ──── */
/*
  The header lives in the root layout and survives navigations, so we
  re-observe whenever the route changes (the sections on each page are
  different elements). The active id is stored with the route it was
  measured on, so a stale value from the previous page is never shown.
*/
function useActiveSection(sectionIds: string[], routeKey: string) {
  const [active, setActive] = useState({ route: "", id: "" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the entry with the highest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        setActive({ route: routeKey, id: visible.length > 0 ? visible[0].target.id : "" });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5] }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, routeKey]);

  return active.route === routeKey ? active.id : "";
}

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const activeSection = useActiveSection(SECTION_IDS, pathname);

  const isLinkActive = useCallback(
    (link: NavLinkItem) => {
      if (activeSection) {
        if (link.sectionId) {
          return activeSection === link.sectionId;
        }
        return false;
      }

      if (link.sectionId) {
        return false;
      }
      if (link.href === "/projects") {
        return pathname.startsWith("/projects");
      }
      if (link.href === "/skills") {
        return pathname.startsWith("/skills");
      }
      return pathname === link.href;
    },
    [activeSection, pathname]
  );

  const ariaCurrent = (link: NavLinkItem) =>
    isLinkActive(link) ? (link.sectionId ? ("location" as const) : ("page" as const)) : undefined;

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    // Delay to avoid catching the opening click
    const timer = setTimeout(() => {
      document.addEventListener("click", onClick);
    }, 10);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("click", onClick);
    };
  }, [isMobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    // The view-transition name pins the header above sliding page content
    <header className="fixed top-0 left-0 right-0 z-50" style={{ viewTransitionName: "site-header" }}>
      <motion.div
        className="border-b border-[var(--stroke)] bg-[var(--bg-0)]"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav className="site-container" aria-label="Primary">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <TransitionLink
                href="/"
                transitionType="nav-lateral"
                className="flex items-center gap-3 text-[var(--text-strong)] font-semibold tracking-tight leading-none"
              >
                <span className="section-title text-lg sm:text-2xl" translate="no">K Harshit</span>
                <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 pill kbd text-[0.7rem]">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--good)] opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--good)]" />
                  </span>
                  Open for Opportunities
                </span>
              </TransitionLink>
            </div>

            <div className="hidden sm:ml-6 sm:flex sm:items-center sm:gap-1">
              {NAV_LINKS.map((link) => (
                <NavAnchor
                  key={link.href}
                  link={link}
                  className={`relative px-3 py-2 rounded-full text-sm font-medium transition-colors ${
                    isLinkActive(link)
                      ? "text-[var(--text-strong)]"
                      : "text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--surface-0)]"
                  }`}
                >
                  <span aria-current={ariaCurrent(link)}>{link.label}</span>
                  {isLinkActive(link) && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-5 rounded-full bg-[var(--accent)]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </NavAnchor>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <ThemeToggle />
              <a href={personal.calLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary shine text-sm px-4 py-2">
                Let&rsquo;s Talk
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            <div className="sm:hidden flex items-center gap-1">
              <ThemeToggle />
              <button
                type="button"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--surface-0)]"
                aria-controls="mobile-menu"
                aria-expanded={isMobileMenuOpen}
                onClick={toggleMobileMenu}
              >
                <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span>
                <svg
                  className={`${isMobileMenuOpen ? "hidden" : "block"} h-6 w-6`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg
                  className={`${isMobileMenuOpen ? "block" : "hidden"} h-6 w-6`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </motion.div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            className="sm:hidden"
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="site-container py-3">
              <div className="glass rounded-2xl p-3" style={{ overscrollBehavior: "contain" }}>
                {NAV_LINKS.map((link) => (
                  <NavAnchor
                    key={link.href}
                    link={link}
                    onClick={closeMobileMenu}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isLinkActive(link)
                        ? "text-[var(--text-strong)] bg-[var(--surface-0)]"
                        : "text-[var(--muted)] hover:text-[var(--text-strong)] hover:bg-[var(--surface-0)]"
                    }`}
                  >
                    <span aria-current={ariaCurrent(link)}>{link.label}</span>
                  </NavAnchor>
                ))}

                <div className="pt-3">
                  <a href={personal.calLink} target="_blank" rel="noopener noreferrer" onClick={closeMobileMenu} className="btn btn-primary w-full shine">
                    Let&rsquo;s Talk
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
