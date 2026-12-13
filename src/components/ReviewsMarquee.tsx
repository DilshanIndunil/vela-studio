"use client";

import React, { useEffect, useRef, useState } from "react";
import { KIND_WORDS_ROW_1, KIND_WORDS_ROW_2 } from "@/data/studio";
import { Reveal } from "./Reveal";

type Tile = (typeof KIND_WORDS_ROW_1)[number] | (typeof KIND_WORDS_ROW_2)[number];

/**
 * Verbatim Salonpro Reviews Marquee Row (framer-hy6akk / framer-1h399ua):
 * - Velocity: 50px/s, smooth deceleration on hover to 20px/s (tickerEffectHoverModifier: 20)
 * - Draggable horizontally (tickerEffectDraggable: true) with infinite seamless wrap
 * - Exact card & photo dimensions: 360×320px desktop (300×320px mobile), gap 16px
 */
function TickerRow({
  items,
  direction,
  rowIndex,
}: {
  items: readonly Tile[];
  direction: "left" | "right";
  rowIndex: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const stateRef = useRef({
    offset: 0,
    speed: 50,
    targetSpeed: 50,
    dragging: false,
    lastX: 0,
    initialized: false,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sign = direction === "left" ? -1 : 1;
    let rafId = 0;
    let lastT = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      const st = stateRef.current;
      const track = trackRef.current;

      if (track) {
        const halfW = track.scrollWidth / 2;
        if (halfW > 0) {
          if (!st.initialized) {
            st.offset = direction === "right" ? -halfW : 0;
            st.initialized = true;
          }
          if (!st.dragging) {
            st.speed += (st.targetSpeed - st.speed) * Math.min(1, dt * 7);
            st.offset += sign * st.speed * dt;
          }
          while (st.offset <= -halfW) st.offset += halfW;
          while (st.offset > 0) st.offset -= halfW;
          track.style.transform = `translate3d(${st.offset.toFixed(2)}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [direction]);

  return (
    <div
      data-reviews-row={rowIndex}
      className={`overflow-hidden select-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      onMouseEnter={() => {
        stateRef.current.targetSpeed = 20;
      }}
      onMouseLeave={() => {
        stateRef.current.targetSpeed = 50;
        stateRef.current.dragging = false;
        setDragging(false);
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        stateRef.current.dragging = true;
        stateRef.current.lastX = e.clientX;
        setDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }}
      onPointerMove={(e) => {
        const st = stateRef.current;
        if (!st.dragging) return;
        const dx = e.clientX - st.lastX;
        st.lastX = e.clientX;
        st.offset += dx;
      }}
      onPointerUp={(e) => {
        stateRef.current.dragging = false;
        setDragging(false);
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }}
      onPointerCancel={() => {
        stateRef.current.dragging = false;
        setDragging(false);
      }}
      style={{ touchAction: "pan-y" }}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 gap-4 pr-4">
            {items.map((tile, tileIdx) =>
              tile.type === "quote" ? (
                <article
                  key={`q-${rowIndex}-${dup}-${tileIdx}`}
                  className="flex h-[320px] w-[300px] shrink-0 flex-col justify-between bg-white p-8 sm:w-[360px]"
                >
                  <p
                    className="text-[14px] tracking-[0.14em] text-[#331f1f]"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#331f1f]">
                    {tile.quote}
                  </p>
                  <div>
                    <p className="text-[15px] font-normal text-[#331f1f]">
                      {tile.author}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#6e5c57]">
                      {tile.service}
                    </p>
                  </div>
                </article>
              ) : (
                <div
                  key={`p-${rowIndex}-${dup}-${tileIdx}`}
                  className="relative h-[320px] w-[240px] shrink-0 overflow-hidden bg-[#efe5dc] sm:w-[360px]"
                >
                  <img
                    src={tile.src}
                    alt={tile.alt}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                  />
                </div>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewsMarquee() {
  return (
    <Reveal className="mt-14 space-y-4">
      <TickerRow items={KIND_WORDS_ROW_1} direction="left" rowIndex={1} />
      <TickerRow items={KIND_WORDS_ROW_2} direction="right" rowIndex={2} />
    </Reveal>
  );
}
