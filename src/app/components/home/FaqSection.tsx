"use client";

import React, { useState } from "react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "How long has Millenium Marbles been in the marble industry?",
    answer:
      "Millenium Marbles traces its imported-marble journey back to 1998 and states that it has more than 25 years of experience in the natural-stone industry.",
  },
  {
    question: "Where are Millenium Marbles’ showrooms and factories located?",
    answer:
      "Millenium Marbles has showrooms in Mumbai, Gurugram and Indore, and its factory locations include Silvassa, Shoolagiri and Kishangarh.",
  },
  {
    question:
      "Does Millenium Marbles supply natural stone to architects and interior designers?",
    answer:
      "Yes. Millenium Marbles specifically identifies architects, homeowners and interior designers among the customers who use its natural-stone collections.",
  },
  {
    question: "Can home owners purchase marble from Millenium Marbles?",
    answer:
      "Yes. Homeowners can explore the company’s natural-stone collections and contact Millenium Marbles to discuss suitable materials, project requirements and availability.",
  },
  {
    question: "Can Millenium Marbles support large architectural projects?",
    answer:
      "Yes. Millenium Marbles has multiple factory locations and a broad natural-stone collection serving residential, commercial and architectural requirements. Specific stone availability and project requirements should be confirmed directly with the company.",
  },
  {
    question: "What types of natural stones does Millenium Marbles offer?",
    answer:
      "Millenium Marbles offers a curated collection of natural stones including Marble, Travertine, Onyx, Exotic Stones, Granite, Limestone and Quartzite. These materials are suitable for residential, commercial, architectural and interior design projects.",
  },
  {
    question: "Where can I buy marble from Millenium Marbles in India?",
    answer:
      "Millenium Marbles has showrooms in Mumbai, Gurugram and Indore, with factory locations in Silvassa, Shoolagiri and Kishangarh, and customers can contact the company to confirm stone availability, collections and current stock.",
  },
  {
    question: "What should I consider when choosing natural stone?",
    answer:
      "Consider the intended application, color, veining, finish, thickness, dimensions, durability, maintenance requirements, availability and overall design. For larger projects, it is advisable to inspect the actual slabs and lot before final selection.",
  },
  {
    question: "Why does natural stone look different from one slab to another?",
    answer:
      "Natural stone develops through geological processes, so variations in color, veining, pattern and texture are normal. These differences give every slab its individual character and make natural stone visually unique.",
  },
  {
    question:
      "What is the difference between marble, quartzite, onyx and travertine?",
    answer:
      "Each natural stone has different characteristics in terms of appearance, hardness, porosity, maintenance and suitable applications. Our team can recommend the most appropriate stone depending on where and how it will be used.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="bg-[#101010] py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-12"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-[1000px]">
        <h2 className="text-center text-3xl sm:text-4xl lg:text-[48px] font-normal tracking-wide mb-12 sm:mb-16">
          <span className="text-white">Frequently Asked </span>
          <span className="text-[#4f88d2]">Question ?</span>
        </h2>

        <div className="mx-auto max-w-[760px] border-t border-white/15">
          {HOMEPAGE_FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-white/15">
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left group cursor-pointer focus:outline-none"
                >
                  <span className="font-[var(--font-open-sans)] text-[14px] sm:text-[15px] font-semibold text-white/95 group-hover:text-white transition-colors leading-snug">
                    {item.question}
                  </span>

                  <span
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "border-[#4f88d2] text-[#4f88d2]"
                        : "border-white/70 text-white/80 group-hover:border-white group-hover:text-white"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    >
                      <line x1="6" y1="1.5" x2="6" y2="10.5" />
                      <line x1="1.5" y1="6" x2="10.5" y2="6" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="font-[var(--font-open-sans)] text-[13px] sm:text-[14px] text-[#b8b8b8] font-light leading-relaxed pb-5 sm:pb-6 pr-8">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
