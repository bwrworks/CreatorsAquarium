"use client";

import React, { useState, useId } from "react";
import { ChevronDown } from "lucide-react";
import { FAQItem } from "@/lib/data/faqs";

interface FAQAccordionProps {
  faqs: FAQItem[];
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  const baseId = useId();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openQuestions, setOpenQuestions] = useState<string[]>(() =>
    faqs.slice(0, 2).map((f) => f.question)
  );

  const categories = ["All", "Service", "Pricing", "Process", "Safety"];

  const filteredFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  const toggleQuestion = (question: string) => {
    setOpenQuestions((prev) =>
      prev.includes(question) ? prev.filter((q) => q !== question) : [...prev, question]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeCategory === cat
                ? "bg-[#0A0A0A] text-white shadow-xs"
                : "bg-white hover:bg-neutral-100 text-neutral-600 hover:text-[#0A0A0A] border border-neutral-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openQuestions.includes(faq.question);
          return (
            <div
              key={`${baseId}-${idx}`}
              className="rounded-xl bg-white border border-neutral-200 overflow-hidden transition-colors shadow-xs"
            >
              <button
                type="button"
                onClick={() => toggleQuestion(faq.question)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="text-sm sm:text-base font-bold text-[#0A0A0A]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#0A0A0A] flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 pt-3 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 bg-neutral-50/70">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
