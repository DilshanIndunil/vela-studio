"use client";

import React, { useEffect, useRef, useState } from "react";

export type RevealVariant = "up" | "scale-drop" | "card-drop" | "pop";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
  trigger?: "inView" | "mount";
  threshold?: number;
  as?: "div" | "span";
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: "reveal-up",
  "scale-drop": "reveal-scale-drop",
  "card-drop": "reveal-card-drop",
  pop: "reveal-pop",
};

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
  trigger = "inView",
  threshold = 0.15,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement & HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    if (trigger === "mount") {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [trigger, threshold]);

  const Tag = as;

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-revealed={visible ? "true" : "false"}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
      className={`${VARIANT_CLASS[variant]} ${visible ? "is-visible" : ""} ${as === "span" ? "inline-block" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
