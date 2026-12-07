"use client";

import React, { useState } from "react";
import { MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { useQuoteModal } from "@/components/context/QuoteModalContext";

interface WhatsAppButtonProps {
  customMessage?: string;
}

export function WhatsAppButton({ customMessage }: WhatsAppButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { openQuoteModal } = useQuoteModal();
  const url = getWhatsAppUrl(customMessage);

  return (
    <>
      {/* Desktop Floating WhatsApp Pill */}
      <div className="hidden md:block fixed bottom-6 right-6 z-40 print:hidden">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="group flex items-center bg-[#15803D] hover:bg-[#166534] text-white rounded-full p-3 shadow-lg shadow-emerald-950/20 transition-all duration-300 ease-out"
          aria-label="Chat with Creators Aquarium on WhatsApp"
        >
          <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white/15">
            <MessageCircle className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#4ADE80] ring-2 ring-[#15803D]" />
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 ease-out whitespace-nowrap ${
              isHovered
                ? "max-w-[220px] opacity-100 ml-2.5 mr-2"
                : "max-w-0 opacity-0 ml-0 mr-0"
            }`}
          >
            <span className="text-xs font-bold tracking-wide">
              WhatsApp Quote
            </span>
          </div>
        </a>
      </div>

      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DCE4DF] px-3 py-2 flex items-center gap-2 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] print:hidden">
        <a
          href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
          className="flex-1 py-2.5 px-2 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-[11px] font-bold text-[#0F172A] flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-[#15803D]" />
          <span>Call</span>
        </a>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-2 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold text-[#065F46] flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#15803D]" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => openQuoteModal("NEW SETUP")}
          className="flex-[1.35] py-2.5 px-3 rounded-lg bg-[#15803D] text-[11px] font-bold text-white flex items-center justify-center gap-1 shadow-xs cursor-pointer"
        >
          <span>Free Quote</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </>
  );
}
