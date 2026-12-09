"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, X } from "lucide-react";
import { siteConfig, navLinks, megaMenuGroups } from "@/data/site";

export interface NavbarProps {
  variant?: "transparent-light" | "solid";
}

const primaryLinks = navLinks.filter((link) => link.href !== "/contact");

// Manual scroll-threshold controls (all values in pixels)
const TOP_TRANSPARENT_MAX_PX = 48; // Scroll past top before blended bar becomes floating pill
const COMPACT_START_Y_PX = 550; // Minimum scroll depth before compacting can begin
const COMPACT_DOWN_SCROLL_PX = 200; // Extra downward scroll after start/expand before compacting
const EXPAND_UP_SCROLL_PX = 2000; // Upward scroll needed while compact to expand back out

function Brand({
  onClick,
  inverted = false,
  compact = false,
}: {
  onClick?: () => void;
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center shrink-0 relative font-display tracking-[-0.04em] transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-accent-deep focus-visible:outline-offset-4 rounded-full ${compact ? "text-[1.15rem] sm:text-[1.28rem]" : "text-[1.45rem] sm:text-[1.65rem]"
        } ${inverted ? "text-white" : "text-ink"}`}
      aria-label={`${siteConfig.name} — home`}
      onClick={onClick}
    >
      <span>{siteConfig.name}</span>
    </Link>
  );
}

function DirectoryLinks({ onNavigate }: { onNavigate: () => void }) {
  return megaMenuGroups.map((group) => (
    <div className="clinic-nav-group" key={group.title}>
      <h3>
        {group.title === "Main"
          ? "Clinic"
          : group.title === "Utility"
            ? "Site information"
            : group.title}
      </h3>
      <ul>
        {group.items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} onClick={onNavigate}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ));
}

export function Navbar(props: NavbarProps) {
  const pathname = usePathname();
  // Remount navigation state on route changes, including browser back/forward.
  return <Navigation key={pathname} pathname={pathname} variant={props.variant} />;
}

function Navigation({ pathname }: NavbarProps & { pathname: string }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [deepScrollDown, setDeepScrollDown] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const directoryRef = useRef<HTMLLIElement>(null);
  const directoryPanelRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const deepScrollRef = useRef(false);
  const downAnchorYRef = useRef(0);
  const upAnchorYRef = useRef(0);
  const thresholdsRef = useRef({
    topTransparentMaxPx: TOP_TRANSPARENT_MAX_PX,
    compactStartYPx: COMPACT_START_Y_PX,
    compactDownScrollPx: COMPACT_DOWN_SCROLL_PX,
    expandUpScrollPx: EXPAND_UP_SCROLL_PX,
  });

  useEffect(() => {
    thresholdsRef.current = {
      topTransparentMaxPx: TOP_TRANSPARENT_MAX_PX,
      compactStartYPx: COMPACT_START_Y_PX,
      compactDownScrollPx: COMPACT_DOWN_SCROLL_PX,
      expandUpScrollPx: EXPAND_UP_SCROLL_PX,
    };
  });

  const hasDarkTop =
    pathname === "/about" ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/blog" ||
    pathname === "/videos" ||
    pathname.startsWith("/videos/") ||
    pathname === "/careers" ||
    pathname === "/contact";
  const isDarkSurface = !scrolled && hasDarkTop;
  const isCompact =
    scrolled &&
    deepScrollDown &&
    !hovered &&
    !focusWithin &&
    !moreOpen &&
    !mobileOpen;

  function closeMore() {
    clearTimeout(hoverTimer.current);
    setMoreOpen(false);
  }

  function closeMobile() {
    dialogRef.current?.close();
  }

  function current(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  }

  useEffect(() => {
    const syncScroll = () => {
      const y = window.scrollY;
      const {
        topTransparentMaxPx,
        compactStartYPx,
        compactDownScrollPx,
        expandUpScrollPx,
      } = thresholdsRef.current;

      setScrolled(y > topTransparentMaxPx);

      if (y <= topTransparentMaxPx) {
        deepScrollRef.current = false;
        setDeepScrollDown(false);
        downAnchorYRef.current = y;
        upAnchorYRef.current = y;
        return;
      }

      if (!deepScrollRef.current) {
        if (y <= compactStartYPx || y < downAnchorYRef.current) {
          downAnchorYRef.current = y;
        }
        if (
          y > compactStartYPx &&
          y - downAnchorYRef.current >= compactDownScrollPx
        ) {
          deepScrollRef.current = true;
          upAnchorYRef.current = y;
          setDeepScrollDown(true);
        }
      } else {
        if (y > upAnchorYRef.current) {
          upAnchorYRef.current = y;
        }
        if (upAnchorYRef.current - y >= expandUpScrollPx) {
          deepScrollRef.current = false;
          downAnchorYRef.current = y;
          setDeepScrollDown(false);
        }
      }
    };

    const initialY = window.scrollY;
    downAnchorYRef.current = initialY;
    upAnchorYRef.current = initialY;
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1024px)");
    const reset = () => {
      closeMore();
      closeMobile();
    };
    breakpoint.addEventListener("change", reset);
    return () => {
      breakpoint.removeEventListener("change", reset);
      clearTimeout(hoverTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!moreOpen) return;
    function dismiss(event: PointerEvent | FocusEvent) {
      if (
        event.target instanceof Node &&
        !directoryRef.current?.contains(event.target) &&
        !directoryPanelRef.current?.contains(event.target)
      ) {
        closeMore();
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMore();
        moreRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [moreOpen]);

  return (
    <>
      <a href="#main-content" className="clinic-nav-skip">
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-2 sm:px-6 lg:px-10 pointer-events-none">
        <div
          className={`mx-auto transition-all duration-500 ease-[var(--ease-out-expo)] pointer-events-auto ${isCompact
            ? "max-w-[18.5rem] sm:max-w-[23rem] lg:max-w-[46rem] pt-1"
            : scrolled
              ? "max-w-7xl pt-1"
              : "max-w-[144rem]"
            }`}
        >
          <nav
            ref={navRef}
            aria-label="Primary"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setHovered(false);
            }}
            onFocusCapture={(event) => {
              if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
                setFocusWithin(true);
              }
            }}
            onBlurCapture={(event) => {
              if (!navRef.current?.contains(event.relatedTarget as Node | null)) {
                setFocusWithin(false);
              }
            }}
            onClickCapture={() => {
              if (deepScrollRef.current) {
                deepScrollRef.current = false;
                downAnchorYRef.current = window.scrollY;
                setDeepScrollDown(false);
              }
            }}
            className={`relative flex items-center justify-between rounded-full border transition-all duration-500 ease-[var(--ease-out-expo)] ${isCompact
              ? "h-11 sm:h-12 bg-white/95 border-line/90 px-3 sm:px-4 shadow-card backdrop-blur-md"
              : scrolled
                ? "h-14 sm:h-16 bg-white/95 border-line/80 px-4 sm:px-5 shadow-card backdrop-blur-md"
                : "h-16 md:h-[4.5rem] bg-transparent border-transparent px-0 shadow-none"
              }`}
          >
            <Brand onClick={closeMore} inverted={isDarkSurface} compact={isCompact} />

            {/* Center Floating Pill Links */}
            <ul
              className={`hidden items-center rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] lg:flex ${isCompact ? "gap-0.5 p-0.5" : "gap-1 p-1"
                } ${isDarkSurface ? "bg-white/15 backdrop-blur-md" : "bg-surface-alt/90"
                }`}
            >
              {primaryLinks.map((link) => {
                const isActive = current(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`group relative flex items-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent-deep ${isCompact ? "px-2.5 py-1 text-[0.83rem]" : "px-4 py-2 text-[0.92rem]"
                        } ${isActive
                          ? "bg-white text-ink shadow-soft"
                          : isDarkSurface
                            ? "text-white/85 hover:bg-white/15 hover:text-white"
                            : "text-ink-muted hover:bg-surface/70 hover:text-ink"
                        }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full bg-accent transition-transform duration-500 ease-[var(--ease-bounce)] ${isActive ? "scale-100" : "scale-0 group-hover:scale-100"
                          }`}
                      />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                );
              })}

              {/* More Directory Pill Trigger */}
              <li
                ref={directoryRef}
                className="relative"
                onPointerEnter={(event) => {
                  clearTimeout(hoverTimer.current);
                  if (event.pointerType === "mouse") {
                    hoverTimer.current = setTimeout(() => setMoreOpen(true), 180);
                  }
                }}
                onPointerLeave={() => {
                  clearTimeout(hoverTimer.current);
                  if (
                    !directoryRef.current?.contains(document.activeElement) &&
                    !directoryPanelRef.current?.contains(document.activeElement)
                  ) {
                    hoverTimer.current = setTimeout(closeMore, 180);
                  }
                }}
              >
                <button
                  ref={moreRef}
                  type="button"
                  aria-expanded={moreOpen}
                  aria-controls="desktop-site-directory"
                  onClick={() => {
                    clearTimeout(hoverTimer.current);
                    setMoreOpen((value) => !value);
                  }}
                  className={`group relative flex items-center gap-1.5 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent-deep ${isCompact ? "px-2.5 py-1 text-[0.83rem]" : "px-4 py-2 text-[0.92rem]"
                    } ${moreOpen
                      ? "bg-white text-ink shadow-soft"
                      : isDarkSurface
                        ? "text-white/85 hover:bg-white/15 hover:text-white"
                        : "text-ink-muted hover:bg-surface/70 hover:text-ink"
                    }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full bg-accent transition-transform duration-500 ease-[var(--ease-bounce)] ${moreOpen ? "scale-100" : "scale-0 group-hover:scale-100"
                      }`}
                  />
                  <span>More</span>
                  <ChevronDown
                    className={`size-3.5 transition-transform duration-300 ${moreOpen ? "rotate-180" : ""
                      }`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            </ul>

            {/* Right Actions: Rotating-Arrow CTA & 2-Line Mobile Button */}
            <div className="flex items-center gap-2 sm:gap-3">

              <Link
                href="/contact"
                aria-current={current("/contact") ? "page" : undefined}
                className={`group hidden items-center rounded-full font-medium whitespace-nowrap transition-all duration-500 ease-[var(--ease-out-expo)] active:scale-95 lg:inline-flex focus-visible:outline-2 focus-visible:outline-accent-deep focus-visible:outline-offset-2 ${isCompact
                  ? "h-8.5 gap-2 pl-3.5 pr-1 text-[0.82rem]"
                  : "h-11 gap-2.5 pl-5 pr-1.5 text-[0.9rem]"
                  } ${isDarkSurface
                    ? "bg-white text-brand-dark"
                    : "bg-brand-dark text-white"
                  }`}
              >
                <span>Contact Us</span>
                <span
                  className={`flex items-center justify-center rounded-full bg-accent text-on-accent transition-all duration-500 ease-[var(--ease-bounce)] group-hover:-rotate-45 ${isCompact ? "size-6.5" : "size-8"
                    }`}
                >
                  <ArrowRight className={isCompact ? "size-3.5" : "size-4"} aria-hidden="true" />
                </span>
              </Link>

              {/* Animated 2-Line Mobile Menu Toggle */}
              <button
                ref={mobileButton}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => {
                  dialogRef.current?.showModal();
                  setMobileOpen(true);
                }}
                className={`relative flex items-center justify-center rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] active:scale-95 lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-accent-deep focus-visible:outline-offset-2 ${isCompact ? "size-8.5" : "size-11"
                  } ${isDarkSurface ? "bg-white" : "bg-brand-dark"
                  }`}
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 h-[0.125rem] w-5 rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${isDarkSurface ? "bg-brand-dark" : "bg-white"
                      } ${mobileOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
                  />
                  <span
                    className={`absolute left-0 h-[0.125rem] rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${isDarkSurface ? "bg-brand-dark" : "bg-white"
                      } ${mobileOpen
                        ? "bottom-1/2 translate-y-1/2 w-5 -rotate-45"
                        : "bottom-0 w-3.5"
                      }`}
                  />
                </span>
              </button>
            </div>

            {/* Desktop Site Directory Panel (Matched with Floating Pill UI & Bounce/Expo Motion) */}
            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  id="desktop-site-directory"
                  ref={directoryPanelRef}
                  data-lenis-prevent
                  initial={{ opacity: 0, y: -10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.985 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  onPointerEnter={() => clearTimeout(hoverTimer.current)}
                  onPointerLeave={() => {
                    clearTimeout(hoverTimer.current);
                    if (!directoryRef.current?.contains(document.activeElement)) {
                      hoverTimer.current = setTimeout(closeMore, 180);
                    }
                  }}
                  className="hidden lg:block absolute left-0 right-0 top-[calc(100%+0.65rem)] z-40 rounded-3xl border border-line/80 bg-white/95 backdrop-blur-md p-6 xl:p-7 text-ink shadow-float before:absolute before:-top-3 before:inset-x-0 before:h-3"
                >
                  <div className="grid grid-cols-3 gap-6 xl:gap-8">
                    {megaMenuGroups.map((group, groupIdx) => {
                      const groupTitle =
                        group.title === "Main"
                          ? "Clinic"
                          : group.title === "Utility"
                            ? "Site information"
                            : group.title;
                      return (
                        <motion.div
                          key={group.title}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.04 + groupIdx * 0.045,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <h3 className="flex items-center gap-2 font-display text-lg text-ink pb-2.5 mb-2 border-b border-line/70">
                            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                            <span>{groupTitle}</span>
                          </h3>
                          <ul className="space-y-1">
                            {group.items.map((item) => {
                              const isActive = current(item.href);
                              return (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={closeMore}
                                    aria-current={isActive ? "page" : undefined}
                                    className={`group flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent-deep ${isActive
                                      ? "bg-surface-alt text-ink shadow-soft"
                                      : "hover:bg-surface-alt/75"
                                      }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <span
                                        aria-hidden="true"
                                        className={`size-1.5 rounded-full bg-accent shrink-0 transition-transform duration-500 ease-[var(--ease-bounce)] ${isActive ? "scale-100" : "scale-0 group-hover:scale-100"
                                          }`}
                                      />
                                      <div className="min-w-0">
                                        <span className="block text-[0.92rem] font-medium text-ink truncate">
                                          {item.label}
                                        </span>
                                        <span className="block text-xs text-ink-muted truncate">
                                          {item.description}
                                        </span>
                                      </div>
                                    </div>
                                    <ArrowUpRight
                                      className="size-3.5 shrink-0 text-ink-muted opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-accent-deep transition-all duration-300 ease-[var(--ease-out-expo)]"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Directory Footer Action Strip */}
                  <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-5 text-xs sm:text-sm text-ink-muted">
                      <span className="hidden xl:inline text-ink-muted/80 truncate max-w-md">
                        {siteConfig.address.city}, {siteConfig.address.state} &middot; {siteConfig.workingHours.weekdays}
                      </span>
                    </div>

                    <Link
                      href="/contact"
                      onClick={closeMore}
                      className="group inline-flex h-10 items-center gap-2 rounded-full bg-brand-dark pl-4 pr-1 text-[0.86rem] font-medium text-white transition-transform duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-accent-deep"
                    >
                      <span>Contact Us</span>
                      <span className="flex size-7.5 items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:-rotate-45">
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-menu"
        className="clinic-nav-sheet"
        aria-label="Site navigation"
        data-lenis-prevent
        onClose={() => {
          setMobileOpen(false);
          mobileButton.current?.focus();
        }}
      >
        {mobileOpen && (
          <>
            <div className="clinic-nav-sheet-head">
              <Brand onClick={closeMobile} />
              <button
                type="button"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-full text-sm font-semibold text-ink hover:bg-surface-alt transition-colors cursor-pointer"
                onClick={closeMobile}
              >
                <span>Close</span>
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="clinic-nav-sheet-body">
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  aria-current={current(link.href) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <details>
                <summary>
                  More pages <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <div className="clinic-nav-sheet-directory">
                  <DirectoryLinks onNavigate={closeMobile} />
                </div>
              </details>
            </nav>

            <div className="clinic-nav-desk">
              <h2>Front desk</h2>
              <p>{siteConfig.address.full}</p>
              <Link
                href="/contact"
                onClick={closeMobile}
                className="clinic-nav-contact"
              >
                Contact Us <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

export default Navbar;
