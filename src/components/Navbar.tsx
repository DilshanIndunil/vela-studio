"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ANNOUNCEMENTS, BRAND, NAV_LINKS } from "@/data/studio";

/**
 * Verbatim Salonpro Navigation (toplevel-deps.D7Ccb1-e.mjs):
 * - Announcement Ticker (40px, #331f1f, border-bottom #6e5c57) + Nav Bar (80px) wrapped INSIDE
 *   a single fixed Navigation container (120px) that slides up (-130px, opacity 0, 400ms) on scroll down
 *   and glides back down on scroll up or near top.
 * - Announcement ticker: velocity 20px/s, smooth hover deceleration to 10px/s, pointer draggable.
 * - Links: Faculty Glyphic 16px, lowercase, 200ms cubic-bezier(0.44, 0, 0.56, 1) hover color shift.
 */
export function Navbar() {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Smooth rAF draggable announcement ticker (20px/s -> 10px/s on hover)
  const tickerTrackRef = useRef<HTMLDivElement>(null);
  const tickerStateRef = useRef({
    offset: 0,
    speed: 20,
    targetSpeed: 20,
    dragging: false,
    lastX: 0,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rafId = 0;
    let lastT = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const st = tickerStateRef.current;
      const track = tickerTrackRef.current;

      if (track) {
        const halfW = track.scrollWidth / 2;
        if (!st.dragging && halfW > 0) {
          st.speed += (st.targetSpeed - st.speed) * Math.min(1, dt * 8);
          st.offset -= st.speed * dt;
        }
        if (halfW > 0) {
          while (st.offset <= -halfW) st.offset += halfW;
          while (st.offset > 0) st.offset -= halfW;
        }
        track.style.transform = `translate3d(${st.offset.toFixed(2)}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const isHome = pathname === "/";
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      window.scrollTo(0, 0);
      setMobileOpen(false);
    }
    const y = window.scrollY || 0;
    root.setAttribute("data-nav", y <= 40 ? (isHome ? "hero" : "top") : "solid");
    root.setAttribute("data-nav-hidden", "false");
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const isHome = pathname === "/";
    let lastY = window.scrollY || 0;

    const onScroll = () => {
      const y = window.scrollY || 0;
      const delta = y - lastY;
      root.setAttribute("data-nav", y <= 40 ? (isHome ? "hero" : "top") : "solid");

      if (y <= 80 || mobileOpen) {
        root.setAttribute("data-nav-hidden", "false");
      } else if (delta > 4) {
        root.setAttribute("data-nav-hidden", "true");
      } else if (delta < -4) {
        root.setAttribute("data-nav-hidden", "false");
      }
      lastY = y;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname, mobileOpen]);

  const marqueeItems = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <header className="studio-nav-shell">
      {/* Top Announcement Bar (integrated into fixed auto-hiding Navigation, exact 40px) */}
      <div
        className="relative flex h-[40px] w-full cursor-grab items-center overflow-hidden border-b border-[#6e5c57] bg-[#331f1f] text-[13px] tracking-[0.02em] text-[#f8f3ef] select-none active:cursor-grabbing"
        aria-label="Studio announcements"
        onMouseEnter={() => {
          tickerStateRef.current.targetSpeed = 10;
        }}
        onMouseLeave={() => {
          tickerStateRef.current.targetSpeed = 20;
          tickerStateRef.current.dragging = false;
        }}
        onPointerDown={(e) => {
          tickerStateRef.current.dragging = true;
          tickerStateRef.current.lastX = e.clientX;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        onPointerMove={(e) => {
          const st = tickerStateRef.current;
          if (!st.dragging) return;
          const dx = e.clientX - st.lastX;
          st.lastX = e.clientX;
          st.offset += dx;
        }}
        onPointerUp={(e) => {
          tickerStateRef.current.dragging = false;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        onPointerCancel={() => {
          tickerStateRef.current.dragging = false;
        }}
      >
        <div
          ref={tickerTrackRef}
          data-announcement-ticker="true"
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {marqueeItems.map((item, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center whitespace-nowrap"
                >
                  <span className="px-6">{item}</span>
                  <span className="opacity-60" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main Bar (Desktop Top transparent over hero -> Solid #f8f3ef with #e6dad2 border) */}
      <div className="studio-nav-bar">
        <div className="container-studio flex h-[80px] items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display studio-nav-ink text-[26px] tracking-[0.12em] uppercase sm:text-[28px]"
          >
            {BRAND.name}
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-display studio-nav-link text-[15px] font-normal lowercase tracking-[0.01em] lg:text-[16px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link href="/#contact" className="studio-nav-cta">
              Book now
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="studio-nav-ink inline-flex min-h-[42px] items-center gap-2 px-2 text-[15px] lowercase md:hidden"
          >
            <span className="font-display">{mobileOpen ? "close" : "menu"}</span>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 top-[120px] z-40 bg-black/30 backdrop-blur-[2px] md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-50 border-t border-[#e6dad2] bg-[#f8f3ef] px-5 py-6 text-[#331f1f] shadow-lg md:hidden">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-[#e6dad2]"
              >
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display py-3.5 text-[16px] lowercase tracking-[0.02em] text-[#331f1f]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-5">
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary-dark w-full"
                >
                  Book now
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
