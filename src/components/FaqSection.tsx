"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BrandConfig } from "@/lib/brands";

interface FaqSectionProps {
  brand: BrandConfig;
}

export default function FaqSection({ brand }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "How does the 1-category distributor pilot work?",
      answer:
        "We launch with one high-demand product category—listing verified producers with transparent grades, MOQs, and wholesale pricing. Distributors place structured bulk orders in minutes so you can measure adoption before scaling to every category.",
    },
    {
      question: `How do producers list products on ${brand.wordmark}?`,
      answer:
        "Producers submit product specs, origin location, packaging units, and MOQ tiers through a quick onboarding checklist. Once verified, their listings appear live in the distributor catalog with automated order routing.",
    },
    {
      question: "How are payments and fulfillment handled?",
      answer:
        "Every bulk order generates a structured proforma invoice reference with chosen fulfillment terms (warehouse delivery, port consolidation, or farm-gate pickup) and supports bank transfer, escrow, or verified buyer terms.",
    },
    {
      question: "Can buyers switch between Naira (NGN) and USD pricing?",
      answer:
        "Yes. Local distributors can browse and order in Naira (₦), while regional and export buyers can toggle seamlessly to USD ($) with real-time bulk volume tier calculations.",
    },
  ];

  return (
    <section
      id="faq"
      className="bg-[#F6F7F5] text-[#0C140E] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-normal uppercase tracking-tight leading-[1.12] max-w-xl">
            Got Questions? We&apos;ve Got You Covered.
          </h2>
          <p className="text-sm text-[#5A665D] max-w-xs leading-relaxed">
            {brand.faqSubtitle}
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-12 sm:mt-16 border-t border-[#0C140E]/12">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="border-b border-[#0C140E]/12">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-7 flex items-start justify-between gap-6 text-left cursor-pointer group"
                >
                  <div className="max-w-2xl">
                    <span className="text-base sm:text-lg font-medium text-[#0C140E] group-hover:text-[#0A2611] transition-colors">
                      {faq.question}
                    </span>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 mt-3"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <p className="overflow-hidden text-sm text-[#5A665D] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                  {/* Circular Directional Indicator */}
                  <span
                    className={`shrink-0 mt-0.5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                      isOpen
                        ? "bg-[#0C140E] text-white"
                        : "border border-[#0C140E]/20 text-[#0C140E]/70 group-hover:border-[#0C140E]"
                    }`}
                  >
                    {isOpen ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
