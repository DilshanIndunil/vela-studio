"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SELECTED_WORK } from "@/data/studio";
import { Reveal } from "./Reveal";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

/** Deterministic non-adjacent shuffle matching Salonpro's Ot(count, total, seed) */
function buildRingOrder(imageCount: number, tileCount: number, seed: number): number[] {
  if (imageCount <= 1) return Array.from({ length: tileCount }, () => 0);
  let r = (((Math.max(0, Math.round(seed)) + 1) * 0x9e3779b1) >>> 0);
  const rand = () => {
    r = ((r * 1664525 + 0x3c6ef35f) >>> 0);
    return r / 4294967296;
  };
  const makeBag = () => {
    const arr = Array.from({ length: imageCount }, (_, idx) => idx);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  };
  const out: number[] = [];
  let bag: number[] = [];
  for (let i = 0; i < tileCount; i++) {
    const prev = i > 0 ? out[i - 1] : -1;
    const first = out[0];
    const ok = (v: number) => v !== prev && (i !== tileCount - 1 || v !== first);
    let idx = bag.findIndex(ok);
    if (idx === -1) {
      bag = bag.concat(makeBag());
      idx = bag.findIndex(ok);
      if (idx === -1) idx = 0;
    }
    out.push(bag.splice(idx, 1)[0]);
  }
  return out;
}

interface LightboxState {
  src: string;
  alt: string;
  caption: string;
}

export function WorkGallery() {
  const [isMobile, setIsMobile] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [lightboxVisible, setLightboxVisible] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hiddenFlagsRef = useRef<boolean[]>([]);

  const angleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const velRef = useRef(0);
  const inViewRef = useRef(true);
  const lightboxOpenRef = useRef(false);
  const movedDuringPointerRef = useRef(false);
  const dragRef = useRef({
    pressed: false,
    active: false,
    id: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastT: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 809.98px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Exact Salonpro kt(e) props:
  // Desktop: aspect 4:5 (0.8), tileSize 277, gap 0, radius 680, perspective 1.5, scrollSpeed 1, seed 50, height 436px
  // Mobile (<810px): aspect 2:3 (0.667), tileSize 179, gap 8, radius 220, perspective 2, scrollSpeed 1, seed 50
  const config = useMemo(() => {
    const aspectRatio = isMobile ? 2 / 3 : 4 / 5;
    const tileH = isMobile ? 179 : 277;
    const tileW = tileH * aspectRatio;
    const gap = isMobile ? 8 : 0;
    const radius = isMobile ? 220 : 680;
    const perspectiveFactor = isMobile ? 2 : 1.5;
    const perspectivePx = (1 + clamp(perspectiveFactor, 0.05, 3)) * radius;
    const angularStepRad = 2 * Math.atan((tileW + gap) / (2 * radius));
    const count = clamp(Math.round((2 * Math.PI) / angularStepRad), 6, 120);
    const step = 360 / count;
    const degPerPx = 180 / (Math.PI * radius);
    const stageHeight = isMobile ? 320 : 436;
    return {
      tileW,
      tileH,
      radius,
      perspectivePx,
      count,
      step,
      degPerPx,
      scrollSpeed: 1,
      stageHeight,
    };
  }, [isMobile]);

  const configRef = useRef(config);
  configRef.current = config;

  const ringOrder = useMemo(
    () => buildRingOrder(SELECTED_WORK.length, config.count, 50),
    [config.count]
  );

  const renderRing = useCallback(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const { radius, count, step } = configRef.current;
    const current = angleRef.current;
    // Camera inside concave cylinder: +R then rotateY(angle); tiles sit at -R
    ring.style.transform = `translateZ(${radius}px) rotateY(${current}deg)`;
    for (let i = 0; i < count; i++) {
      const tile = tileRefs.current[i];
      if (!tile) continue;
      let rel = (i * step + current) % 360;
      if (rel > 180) rel -= 360;
      if (rel < -180) rel += 360;
      const shouldHide = Math.abs(rel) > 100; // Salonpro jt = 100
      if (hiddenFlagsRef.current[i] !== shouldHide) {
        hiddenFlagsRef.current[i] = shouldHide;
        tile.style.visibility = shouldHide ? "hidden" : "visible";
      }
    }
  }, []);

  useEffect(() => {
    hiddenFlagsRef.current = [];
    renderRing();
  }, [config.count, config.step, config.radius, renderRing]);

  useEffect(() => {
    lightboxOpenRef.current = !!lightbox;
  }, [lightbox]);

  // IntersectionObserver (rootMargin: 200px) matching Salonpro kt(e)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) inViewRef.current = entries[0].isIntersecting;
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 60fps spring-lerp & drag inertia loop (0.14 idle lerp, 0.5 drag lerp, 0.94 inertia decay)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtMs = Math.min(64, now - lastTime);
      lastTime = now;
      const dt = dtMs / 16.667;

      if (inViewRef.current) {
        const drag = dragRef.current;
        if (!drag.active && !lightboxOpenRef.current) {
          if (Math.abs(velRef.current) > 0.002) {
            targetAngleRef.current += velRef.current * dt;
            velRef.current *= Math.pow(0.94, dt);
          } else {
            velRef.current = 0;
          }
        }
        const lerpRate = drag.active ? 0.5 : 0.14;
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) > 0.001) {
          angleRef.current += diff * (1 - Math.pow(1 - lerpRate, dt));
          renderRing();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [renderRing]);

  // Exact Salonpro page-scroll & wheel-linked rotation
  useEffect(() => {
    let wheelLockUntil = 0;
    let lastScrollY = window.scrollY || document.documentElement.scrollTop || 0;

    const onWheel = (e: WheelEvent) => {
      const cfg = configRef.current;
      if (!inViewRef.current || lightboxOpenRef.current || !cfg.scrollSpeed || e.ctrlKey) {
        return;
      }
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 800 : 1;
      const dy = e.deltaY * scale;
      if (dy) {
        wheelLockUntil = performance.now() + 700;
        targetAngleRef.current += dy * cfg.scrollSpeed * cfg.degPerPx;
      }
    };

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      const delta = y - lastScrollY;
      lastScrollY = y;
      const cfg = configRef.current;
      if (
        delta &&
        inViewRef.current &&
        !lightboxOpenRef.current &&
        cfg.scrollSpeed &&
        performance.now() >= wheelLockUntil
      ) {
        targetAngleRef.current += delta * cfg.scrollSpeed * cfg.degPerPx;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true, capture: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, []);

  // Horizontal trackpad swipe over the cylinder
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onHorizontalWheel = (e: WheelEvent) => {
      if (
        !lightboxOpenRef.current &&
        e.deltaX !== 0 &&
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
      ) {
        e.preventDefault();
        targetAngleRef.current += e.deltaX * configRef.current.degPerPx;
      }
    };
    el.addEventListener("wheel", onHorizontalWheel, { passive: false });
    return () => el.removeEventListener("wheel", onHorizontalWheel);
  }, []);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => setLightboxVisible(true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const closeLightbox = () => {
    setLightboxVisible(false);
    window.setTimeout(() => setLightbox(null), 260);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lightboxOpenRef.current) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    movedDuringPointerRef.current = false;
    velRef.current = 0;
    dragRef.current = {
      pressed: true,
      active: false,
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: e.timeStamp,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.pressed || d.id !== e.pointerId) return;
    if (!d.active) {
      const dx = Math.abs(e.clientX - d.startX);
      const dy = Math.abs(e.clientY - d.startY);
      if (dx > 6 && dx > dy) {
        d.active = true;
        movedDuringPointerRef.current = true;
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
    const dx = e.clientX - d.lastX;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    const deltaDeg = -dx * configRef.current.degPerPx;
    targetAngleRef.current += deltaDeg;
    velRef.current = velRef.current * 0.5 + (deltaDeg / (dt / 16.667)) * 0.5;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
  };

  const onPointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d.id !== e.pointerId) return;
    if (d.active) {
      if (e.timeStamp - d.lastT > 80) velRef.current = 0;
      setDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    d.pressed = false;
    d.active = false;
    d.id = -1;
  };

  const nudge = (dir: -1 | 1) => {
    targetAngleRef.current += dir * configRef.current.step * 1.5;
  };

  return (
    <div>
      {/* Exact Salonpro Drag Hint with gently mirroring arrows */}
      <div className="mt-5 flex items-center justify-center gap-6 text-[13px] text-[#6e5c57]">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Rotate gallery left"
          className="drag-hint-left inline-flex h-8 w-8 items-center justify-center text-[#331f1f] transition-opacity hover:opacity-65"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
        </button>
        <span className="select-none">Click and drag to explore more</span>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Rotate gallery right"
          className="drag-hint-right inline-flex h-8 w-8 items-center justify-center text-[#331f1f] transition-opacity hover:opacity-65"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Exact Salonpro Concave 3D Cylinder Stage with Y/Z scroll reveal */}
      <Reveal>
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUpOrCancel}
          onPointerCancel={onPointerUpOrCancel}
          data-cylinder-stage="true"
          style={{
            height: `${config.stageHeight}px`,
            perspective: `${config.perspectivePx}px`,
            perspectiveOrigin: "50% 50%",
            touchAction: "pan-y",
          }}
          className={`relative mt-6 w-full overflow-hidden select-none ${
            dragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
        <div
          ref={ringRef}
          data-cylinder-ring="true"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transformStyle: "preserve-3d",
            willChange: "transform",
            transform: `translateZ(${config.radius}px) rotateY(0deg)`,
          }}
        >
          {ringOrder.map((imgIdx, tileIdx) => {
            const item = SELECTED_WORK[imgIdx] || SELECTED_WORK[0];
            const tileAngle = tileIdx * config.step;
            let norm = (tileAngle + 540) % 360 - 180;
            if (norm > 180) norm -= 360;
            const initiallyHidden = Math.abs(norm) > 100;

            return (
              <button
                key={`tile-${tileIdx}`}
                type="button"
                ref={(el) => {
                  tileRefs.current[tileIdx] = el;
                }}
                onClick={() => {
                  if (movedDuringPointerRef.current) return;
                  setLightbox({
                    src: item.src,
                    alt: item.alt,
                    caption: item.caption,
                  });
                }}
                aria-label={`Inspect ${item.caption}`}
                style={{
                  position: "absolute",
                  width: `${config.tileW}px`,
                  height: `${config.tileH}px`,
                  transform: `rotateY(${tileAngle}deg) translateZ(${-config.radius}px)`,
                  backfaceVisibility: "hidden",
                  visibility: initiallyHidden ? "hidden" : "visible",
                  backgroundColor: "rgba(0, 0, 0, 0.04)",
                  padding: 0,
                  border: "none",
                }}
                className="overflow-hidden focus-visible:outline-2 focus-visible:outline-[#331f1f]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  className="pointer-events-none block h-full w-full object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      </div>
      </Reveal>

      {/* Exact Salonpro Blurred Lightbox (rgba(0,0,0,0.7), blur 18px) */}
      {lightbox &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-6"
          >
            <div
              onClick={closeLightbox}
              style={{
                background: "rgba(0, 0, 0, 0.7)",
                backdropFilter: "blur(18px)",
                opacity: lightboxVisible ? 1 : 0,
                transition: "opacity 0.35s ease",
              }}
              className="absolute inset-0"
            />
            <figure
              onClick={closeLightbox}
              style={{
                opacity: lightboxVisible ? 1 : 0,
                transform: lightboxVisible ? "scale(1)" : "scale(0.92)",
                transition:
                  "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative z-10 flex max-h-[84vh] max-w-[88vw] flex-col items-center"
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                draggable={false}
                className="max-h-[78vh] w-auto max-w-full object-contain shadow-2xl"
              />
              <figcaption className="mt-3 text-[13px] tracking-[0.04em] text-[#f8f3ef]/90">
                {lightbox.caption}
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              style={{ opacity: lightboxVisible ? 1 : 0, transition: "opacity 0.3s ease" }}
              className="fixed top-4 right-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-white transition-transform hover:scale-105"
            >
              <X className="h-6 w-6" strokeWidth={2} />
            </button>
          </div>,
          document.body
        )}
    </div>
  );
}
