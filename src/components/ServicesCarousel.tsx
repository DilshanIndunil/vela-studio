"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICES_OVERVIEW } from "@/data/studio";
import { Reveal } from "./Reveal";

const SERVICE_IMAGES = [
  "/images/work-1.jpg",
  "/images/work-3.jpg",
  "/images/work-2.jpg",
  "/images/work-4.jpg",
  "/images/founder.jpg",
  "/images/result-hair-after.jpg",
];

/**
 * Verbatim Salonpro Services Slideshow (framer-ys5jo4-container + framer-xInKy):
 * - 4 visible on desktop (>=1200px), 2 on tablet (>=810px), 1 on mobile
 * - Infinite wrap + mouse/touch drag + spring { stiffness: 200, damping: 40, mass: 1 }
 * - Individual card scroll-appear: scale(0.8) translateY(-16px) opacity(0) -> 1 (400ms linear)
 * - Hover / Touch-Open: gradient transitions + Extra Details expands over 350ms cubic-bezier(0.44, 0, 0.56, 1)
 */
export function ServicesCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isTouch, setIsTouch] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [cardsEntered, setCardsEntered] = useState(false);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCardsEntered(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCardsEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(vp);
    return () => io.disconnect();
  }, []);

  const count = SERVICES_OVERVIEW.length;
  // Triple list for seamless infinite looping in both directions
  const slots = [...SERVICES_OVERVIEW, ...SERVICES_OVERVIEW, ...SERVICES_OVERVIEW];

  const stateRef = useRef({
    index: count as number, // start on middle copy
    x: 0,
    targetX: 0,
    vx: 0,
    cardW: 360,
    raf: 0,
    lastT: 0,
    pressed: false,
    activeDrag: false,
    moved: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    dragOriginX: 0,
  });

  useEffect(() => {
    const mqTouch = window.matchMedia("(hover: none)");
    const syncTouch = () => setIsTouch(mqTouch.matches);
    syncTouch();
    mqTouch.addEventListener("change", syncTouch);
    return () => mqTouch.removeEventListener("change", syncTouch);
  }, []);

  const syncLayout = useCallback((vc: number) => {
    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const w = vp.clientWidth || window.innerWidth;
    const cw = w / vc;
    const st = stateRef.current;
    st.cardW = cw;
    st.targetX = -st.index * cw;
    st.x = st.targetX;
    st.vx = 0;
    track.style.transform = `translate3d(${st.x.toFixed(2)}px, 0, 0)`;
  }, []);

  useEffect(() => {
    const updateBreakpoint = () => {
      const w = window.innerWidth;
      const vc = w >= 1200 ? 4 : w >= 810 ? 2 : 1;
      setVisibleCount(vc);
      requestAnimationFrame(() => syncLayout(vc));
    };
    updateBreakpoint();
    window.addEventListener("resize", updateBreakpoint);
    return () => window.removeEventListener("resize", updateBreakpoint);
  }, [syncLayout]);

  const startSpring = useCallback(() => {
    const st = stateRef.current;
    if (st.raf) return;
    st.lastT = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - st.lastT) / 1000));
      st.lastT = now;

      if (!st.activeDrag) {
        // Exact Salonpro Carousel transitionControl: spring { stiffness: 200, damping: 40, mass: 1 }
        const force = -200 * (st.x - st.targetX) - 40 * st.vx;
        st.vx += force * dt;
        st.x += st.vx * dt;
      }

      const track = trackRef.current;
      if (track) {
        track.style.transform = `translate3d(${st.x.toFixed(2)}px, 0, 0)`;
      }

      if (
        !st.activeDrag &&
        Math.abs(st.x - st.targetX) < 0.35 &&
        Math.abs(st.vx) < 0.35
      ) {
        st.x = st.targetX;
        st.vx = 0;
        // Silently re-center into the middle copy [count .. 2*count - 1]
        if (st.index < count) {
          st.index += count;
          st.x = -st.index * st.cardW;
          st.targetX = st.x;
        } else if (st.index >= count * 2) {
          st.index -= count;
          st.x = -st.index * st.cardW;
          st.targetX = st.x;
        }
        if (track) {
          track.style.transform = `translate3d(${st.x.toFixed(2)}px, 0, 0)`;
        }
        st.raf = 0;
        return;
      }

      st.raf = requestAnimationFrame(tick);
    };

    st.raf = requestAnimationFrame(tick);
  }, [count]);

  useEffect(() => {
    const st = stateRef.current;
    return () => {
      if (st.raf) cancelAnimationFrame(st.raf);
    };
  }, []);

  const stepBy = (delta: number) => {
    const st = stateRef.current;
    // Keep index safely inside bounds before stepping
    if (st.index < count) {
      st.index += count;
      st.x -= count * st.cardW;
    } else if (st.index >= count * 2) {
      st.index -= count;
      st.x += count * st.cardW;
    }
    st.index += delta;
    st.targetX = -st.index * st.cardW;
    startSpring();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = stateRef.current;
    st.pressed = true;
    st.activeDrag = false;
    st.moved = false;
    st.pointerId = e.pointerId;
    st.startX = e.clientX;
    st.startY = e.clientY;
    st.dragOriginX = st.x;
    st.vx = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    if (!st.pressed || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (!st.activeDrag) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        st.activeDrag = true;
        st.moved = true;
        setDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      } else {
        return;
      }
    }
    st.x = st.dragOriginX + dx;
    st.targetX = st.x;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${st.x.toFixed(2)}px, 0, 0)`;
    }
  };

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stateRef.current;
    if (st.pointerId !== e.pointerId) return;
    if (st.activeDrag) {
      st.activeDrag = false;
      setDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      st.index = Math.round(-st.x / st.cardW);
      st.targetX = -st.index * st.cardW;
      startSpring();
    }
    st.pressed = false;
    st.pointerId = -1;
  };

  return (
    <Reveal className="relative mt-14 w-full">
      <button
        type="button"
        onClick={() => stepBy(-1)}
        aria-label="Previous service"
        className="absolute top-1/2 left-5 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-black/50"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
      </button>

      <button
        type="button"
        onClick={() => stepBy(1)}
        aria-label="Next service"
        className="absolute top-1/2 right-5 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-black/50"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
      </button>

      <div
        ref={viewportRef}
        data-services-carousel="true"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        style={{ touchAction: "pan-y" }}
        className={`w-full overflow-hidden select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          ref={trackRef}
          data-services-track="true"
          className="flex w-full will-change-transform"
        >
          {slots.map((service, idx) => {
            const imgIdx = idx % count;
            return (
              <div
                key={`${service.num}-${idx}`}
                style={{ width: `${100 / visibleCount}%` }}
                className="shrink-0"
              >
                <div
                  className={`reveal-card-drop h-full w-full ${cardsEntered ? "is-visible" : ""}`}
                >
                  <Link
                    href={`/#menu-${service.categoryId}`}
                    draggable={false}
                    onClick={(e) => {
                      if (stateRef.current.moved) e.preventDefault();
                    }}
                    className={`group relative flex h-[520px] w-full flex-col justify-between overflow-hidden border-l border-[#f8f3ef]/50 bg-[#331f1f] text-white sm:h-[560px] ${
                      isTouch ? "service-card-touch-open" : ""
                    }`}
                  >
                    <img
                      src={SERVICE_IMAGES[imgIdx % SERVICE_IMAGES.length]}
                      alt={service.title}
                      draggable={false}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="service-photo-overlay pointer-events-none absolute inset-0"
                      aria-hidden="true"
                    />

                    {/* Top-left Crisp Cream Number Badge (left: 24px, top: 24px, padding: 4px 8px) */}
                    <div className="relative z-10 p-6">
                      <span className="inline-flex items-center justify-center bg-[#f8f3ef] px-2 py-1 text-[11px] font-medium tracking-[0.06em] text-[#331f1f]">
                        {service.num}
                      </span>
                    </div>

                    {/* Bottom Title + Hover-Revealing Extra Details (padding: 32px 28px, 350ms ease) */}
                    <div className="relative z-10 mt-auto px-7 py-8">
                      <h3 className="font-display text-[26px] leading-[1.12] tracking-[0.03em] text-[#f8f3ef] uppercase sm:text-[28px]">
                        {service.title}
                      </h3>

                      <div className="service-extra-details">
                        <div className="overflow-hidden">
                          <p className="mt-3 text-[13px] leading-relaxed text-[#f8f3ef]/90">
                            {service.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between border-t border-white/25 pt-3 text-[13px] font-medium text-[#f8f3ef]">
                            <span>{service.price}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                              strokeWidth={1.6}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}
