"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/studio";
import { Reveal } from "./Reveal";

/**
 * Verbatim Salonpro Team Slideshow (framer-5xod2e-container + framer-bcBQV):
 * - 4 visible on desktop (>=1200px, paddingLeft/Right 48px), 2 tablet (32px), 1 mobile (16px)
 * - Infinite wrap + mouse/touch drag + spring { stiffness: 200, damping: 40, mass: 1 }
 * - Individual Team Card scroll-appear: scale(0.8) translateY(-16px) opacity(0) -> 1 (400ms)
 * - Photo height 400px, Role (#6e5c57) -> Name (#331f1f, uppercase)
 */
export function TeamCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(4);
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

  const count = TEAM_MEMBERS.length;
  const slots = [...TEAM_MEMBERS, ...TEAM_MEMBERS, ...TEAM_MEMBERS];

  const stateRef = useRef({
    index: count as number,
    x: 0,
    targetX: 0,
    vx: 0,
    cardW: 320,
    raf: 0,
    lastT: 0,
    pressed: false,
    activeDrag: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    dragOriginX: 0,
  });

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
    <Reveal className="relative mt-10 w-full px-4 sm:px-8 xl:px-12">
      <button
        type="button"
        onClick={() => stepBy(-1)}
        aria-label="Previous stylist"
        className="absolute top-[200px] left-5 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-black/50"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
      </button>

      <button
        type="button"
        onClick={() => stepBy(1)}
        aria-label="Next stylist"
        className="absolute top-[200px] right-5 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-black/50"
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
      </button>

      <div
        ref={viewportRef}
        data-team-carousel="true"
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
          data-team-track="true"
          className="flex w-full will-change-transform"
        >
          {slots.map((member, idx) => (
            <div
              key={`${member.name}-${idx}`}
              style={{ width: `${100 / visibleCount}%` }}
              className="shrink-0"
            >
              <div
                className={`reveal-card-drop ${cardsEntered ? "is-visible" : ""}`}
              >
                <article className="flex flex-col gap-5">
                  <div className="relative h-[400px] w-full overflow-hidden border-r border-[#f8f3ef]/60 bg-[#efe5dc]">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      draggable={false}
                      className="pointer-events-none h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="px-1">
                    <p className="text-[13px] text-[#6e5c57]">{member.role}</p>
                    <h4 className="font-display mt-1.5 text-[20px] tracking-[0.04em] text-[#331f1f] uppercase">
                      {member.name}
                    </h4>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
