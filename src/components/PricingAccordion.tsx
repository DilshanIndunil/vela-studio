"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { PRICING_MENU } from "@/data/studio";
import { Reveal } from "./Reveal";

const CATEGORY_PHOTOS: Record<string, string> = {
  hair: "/images/work-1.jpg",
  nails: "/images/work-3.jpg",
  laser: "/images/work-4.jpg",
  skin: "/images/hero-mobile.jpg",
  body: "/images/founder.jpg",
  beauty: "/images/work-2.jpg",
};

/**
 * Verbatim Salonpro Pricing Menu Accordion (framer-Suka8):
 * - Header: padding 32px 0, Number (32px), Title, and 48×48px #331f1f square Toggle
 *   that scale-pops in on scroll (scale 0.5 -> 1, 400ms spring).
 * - Expanded Body: 2-column flex/grid (gap 64px, padding-bottom 64px) with service rows left
 *   AND category studio photograph right animating in with scale(0.8) translateY(-16px) (400ms).
 */
export function PricingAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Reveal className="mt-10 border-t border-[#e6dad2]">
      {PRICING_MENU.map((category, idx) => {
        const isOpen = openId === category.id;
        const photoSrc = CATEGORY_PHOTOS[category.id] || "/images/work-1.jpg";
        return (
          <div
            key={category.id}
            id={`menu-${category.id}`}
            className="scroll-mt-24 border-b border-[#e6dad2] bg-white"
          >
            <button
              type="button"
              onClick={() => toggle(category.id)}
              aria-expanded={isOpen}
              aria-controls={`panel-${category.id}`}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-8 text-left transition-colors"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="w-8 shrink-0 text-[12px] tracking-[0.06em] text-[#6e5c57]">
                  {category.num}
                </span>
                <span className="font-display text-[24px] leading-[1.2] tracking-[0.02em] text-[#331f1f] uppercase sm:text-[32px]">
                  {category.title}
                </span>
              </div>

              {/* Exact 48×48px #331f1f square Toggle with scale(0.5 -> 1) pop-in */}
              <Reveal as="span" variant="pop" delayMs={idx * 40} threshold={0.2}>
                <span
                  className="flex h-[48px] w-[48px] shrink-0 items-center justify-center bg-[#331f1f] text-[#f8f3ef] transition-colors duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:bg-[#6e5c57]"
                  aria-hidden="true"
                >
                  <span
                    className="inline-flex transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={1.75} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={1.75} />
                    )}
                  </span>
                </span>
              </Reveal>
            </button>

            <div
              id={`panel-${category.id}`}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <div className="grid grid-cols-1 items-start gap-10 pb-14 lg:grid-cols-12 lg:gap-16">
                  {/* Left: Subtitle + 4 Services */}
                  <div className="lg:col-span-7">
                    <p className="mb-6 text-[15px] leading-relaxed text-[#6e5c57]">
                      {category.subtitle}
                    </p>
                    <div className="divide-y divide-[#e6dad2] border-t border-[#e6dad2]">
                      {category.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-start justify-between gap-6 py-5"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-[16px] font-normal text-[#331f1f]">
                              {item.name}
                            </p>
                            <p className="mt-1 text-[13px] leading-relaxed text-[#6e5c57]">
                              {item.description}
                            </p>
                          </div>
                          <div className="flex shrink-0 flex-col items-end text-right">
                            <span className="text-[16px] font-normal text-[#331f1f]">
                              {item.price}
                            </span>
                            <span className="mt-1 text-[12px] text-[#6e5c57]">
                              {item.duration}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Exact Salonpro Category Photo (framer-o83kv1) with scale(0.8) y(-16px) enter */}
                  <div className="lg:col-span-5">
                    <div
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#efe5dc] lg:aspect-[4/4]"
                      style={{
                        opacity: isOpen ? 1 : 0,
                        transform: isOpen
                          ? "translateY(0px) scale(1)"
                          : "translateY(-16px) scale(0.88)",
                        transition:
                          "opacity 0.4s linear, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <img
                        src={photoSrc}
                        alt={`${category.title} treatments at Vela Studio`}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </Reveal>
  );
}
