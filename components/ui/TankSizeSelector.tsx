"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { TANK_SIZES, TankSizeOption } from "@/lib/data/setup";
import { useQuoteModal } from "@/components/context/QuoteModalContext";
import { getWhatsAppUrl } from "@/lib/constants";

export function TankSizeSelector() {
  const [selectedSizeId, setSelectedSizeId] = useState<string>("3ft");
  const { openQuoteModal } = useQuoteModal();

  const currentSize: TankSizeOption =
    TANK_SIZES.find((s) => s.id === selectedSizeId) || TANK_SIZES[2];

  const whatsappMessage = `Hi Creators Aquarium, I would like to discuss a custom ${currentSize.size} (${currentSize.label}) aquarium setup in Bengaluru.`;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-xl bg-white border border-neutral-200 max-w-3xl mx-auto shadow-xs">
        {TANK_SIZES.map((s) => {
          const isSelected = s.id === selectedSizeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSizeId(s.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-[#0A0A0A] text-white shadow-sm"
                  : "text-neutral-600 hover:text-[#0A0A0A] hover:bg-neutral-100"
              }`}
            >
              {s.size}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-white border border-neutral-200 p-6 sm:p-10 shadow-sm relative overflow-hidden max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-md bg-[#0A0A0A] text-[11px] font-mono font-bold text-white uppercase">
                {currentSize.size} DISPLAY
              </span>
              <span className="text-xs text-neutral-500 font-medium">
                {currentSize.label}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-[#0A0A0A] font-bold">
              {currentSize.label} Configuration
            </h3>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-neutral-500">
                Ideal Placement
              </span>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {currentSize.typicalUse}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-neutral-500">
                Compatible Setup Types
              </span>
              <div className="flex flex-wrap gap-2">
                {currentSize.suitableTypes.map((type) => (
                  <span
                    key={type}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-50 border border-neutral-200 text-xs text-[#0A0A0A] font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A]" />
                    <span>{type}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-neutral-500">
                Example Engineering Scope
              </span>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {currentSize.exampleConfig}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl bg-neutral-50 border border-neutral-200 p-6 text-center space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-neutral-500 block">
                Turnkey Pricing
              </span>
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#0A0A0A] block">
                Custom Quote
              </span>
              <p className="text-[11px] text-neutral-500 leading-relaxed">
                Itemized proposal based on room dimensions, cabinet finish, and livestock vision.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => openQuoteModal("NEW SETUP", undefined, currentSize.size)}
                className="w-full py-3.5 px-4 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
