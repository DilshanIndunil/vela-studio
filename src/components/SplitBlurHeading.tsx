"use client";

import React, { useEffect, useRef, useState } from "react";

interface SplitBlurHeadingProps {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  trigger?: "mount" | "inView";
  startDelayMs?: number;
  staggerMs?: number;
}

export function SplitBlurHeading({
  lines,
  as = "h2",
  className = "",
  trigger = "inView",
  startDelayMs = 40,
  staggerMs = 50,
}: SplitBlurHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(true);
      return;
    }
    if (trigger === "mount") {
      const id = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [trigger]);

  let charCounter = 0;
  const Tag = as;

  return (
    <Tag ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, lineIdx) => (
        <span key={lineIdx} className="block" aria-hidden="true">
          {line.split(" ").map((word, wordIdx, wordsArr) => (
            <span
              key={wordIdx}
              className="inline-block whitespace-nowrap"
              style={{ marginRight: wordIdx < wordsArr.length - 1 ? "0.28em" : "0" }}
            >
              {Array.from(word).map((ch, chIdx) => {
                const delay = startDelayMs + charCounter * staggerMs;
                charCounter += 1;
                return (
                  <span
                    key={chIdx}
                    className={`char-blur-token ${active ? "is-visible" : ""}`}
                    style={{ transitionDelay: active ? `${delay}ms` : "0ms" }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
