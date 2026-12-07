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
      {/* Selector Tabs Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-xl bg-white border border-[#DCE4DF] max-w-3xl mx-auto shadow-xs">
        {TANK_SIZES.map((s) => {
          const isSelected = s.id === selectedSizeId;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSizeId(s.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-[#15803D] text-white shadow-sm"
                  : "text-[#475569] hover:text-[#0F172A] hover:bg-[#EFF4F1]"
              }`}
            >
              {s.size}
            </button>
          );
        })}
      </div>

      {/* Selected Size Card */}
      <div className="rounded-2xl bg-white border border-[#DCE4DF] p-6 sm:p-10 shadow-md relative overflow-hidden max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Details */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-md bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-mono font-bold text-[#15803D] uppercase">
                {currentSize.size} DISPLAY
              </span>
              <span className="text-xs text-[#64748B] font-medium">
                {currentSize.label}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
              {currentSize.label} Configuration
            </h3>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#64748B]">
                Ideal Placement
              </span>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {currentSize.typicalUse}
              </p>
            </div>

            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#64748B]">
                Compatible Setup Types
              </span>
              <div className="flex flex-wrap gap-2">
                {currentSize.suitableTypes.map((type) => (
                  <span
                    key={type}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-xs text-[#0F172A] font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                    <span>{type}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#64748B]">
                Example Engineering Scope
              </span>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {currentSize.exampleConfig}
              </p>
            </div>
          </div>

          {/* Right Action Column */}
          <div className="lg:col-span-4 rounded-xl bg-[#F8FAF8] border border-[#DCE4DF] p-6 text-center space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#0284C7] block">
                Turnkey Pricing
              </span>
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A] block">
                Custom Quote
              </span>
              <p className="text-[11px] text-[#64748B] leading-relaxed">
                Itemized proposal based on room dimensions, cabinet finish, and livestock vision.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => openQuoteModal("NEW SETUP", undefined, currentSize.size)}
                className="w-full py-3.5 px-4 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={getWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-lg bg-white hover:bg-[#EFF4F1] border border-[#DCE4DF] text-xs font-bold uppercase tracking-wider text-[#0F172A] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
