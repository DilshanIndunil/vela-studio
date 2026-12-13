"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS } from "@/data/studio";

/**
 * Verbatim Salonpro FAQ Accordion (framer-VIx0b):
 * - padding: 24px 0, 300ms spring-like cubic-bezier(0.22, 1, 0.36, 1)
 */
export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-[#e6dad2] border-t border-b border-[#e6dad2]">
      {FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-[16px] font-normal text-[#331f1f] transition-colors duration-200 hover:text-[#6e5c57]"
            >
              <span>{faq.question}</span>
              <span
                className="inline-flex shrink-0 text-[#331f1f] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.6} />
                )}
              </span>
            </button>
            <div
              id={`faq-panel-${idx}`}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="accordion-panel-fast"
            >
              <div className="accordion-inner">
                <p className="pb-6 pr-8 text-[15px] leading-relaxed text-[#6e5c57]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
