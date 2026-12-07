import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone, Scissors, Sparkles, Droplets } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateServiceSchema, generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Planted Aquarium Maintenance & Aquascaping Care Bengaluru",
  description:
    "Expert planted aquarium care in Bengaluru. Nature aquarium plant trimming, CO2 calibration, fertilization balance, and algae control from ₹1,499/visit.",
  keywords: [
    "planted aquarium Bangalore",
    "nature aquarium maintenance Bengaluru",
    "aquascaping service Bangalore",
    "aquarium plant trimming Bangalore",
    "high tech planted tank care",
    "ADA nature aquarium maintenance",
    "CO2 aquarium calibration Bangalore",
  ],
  alternates: {
    canonical: `${BASE_URL}/services/planted-aquarium`,
  },
  openGraph: {
    title: "Planted Aquarium Maintenance & Aquascaping Care Bengaluru | Creators Aquarium",
    description:
      "Specialist botanical maintenance for Nature Aquariums across Bengaluru. Plant trimming, CO2 optimization, and algae control from ₹1,499.",
    url: `${BASE_URL}/services/planted-aquarium`,
    images: [`${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`],
  },
};

export default function PlantedAquariumPage() {
  const service = SERVICES.find((s) => s.slug === "planted-aquarium")!;

  const serviceJsonLd = generateServiceSchema({
    name: "Planted Aquarium & Aquascaping Care",
    description: service.fullDescription,
    url: "/services/planted-aquarium",
    image: `${BASE_URL}${service.image}`,
    startingPrice: "1499",
    category: "Planted Aquarium Maintenance",
  });

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Planted Aquarium Care", url: "/services/planted-aquarium" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-20 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
              SPECIALIST HORTICULTURE
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Planted Aquarium &amp; Aquascaping Care
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Botanical precision for Nature Aquariums. Plant trimming, CO₂ optimization, macro/micro nutrient dosing, and biological algae prevention across Bengaluru.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/8] w-full rounded-2xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-lg">
            <Image
              src={service.image}
              alt="Planted Nature Aquarium with moss peaks, foreground carpet, and schooling fish in Bengaluru"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 px-4 py-2 rounded-lg bg-white/95 backdrop-blur-sm border border-[#DCE4DF] text-xs text-[#15803D] font-mono font-bold shadow-xs">
              Starting from ₹1,499 / visit
            </div>
          </div>

          {/* 3 Botanical Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                <Scissors className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Surgical Trimming</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Curved stainless scissors for foreground carpet contouring (Monte Carlo, Pearlweed) and background stem bushing (Rotala, Ludwigia).
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0284C7]">
                <Droplets className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">CO₂ &amp; Light Balance</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Drop checker verification, bubble counter tuning, ceramic diffuser scrubbing, and photoperiod timing to prevent algae outbreaks.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Targeted Nutrition</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Nitrogen, Phosphorus, Potassium, and Iron dosing calibration based on actual plant uptake and bioload.
              </p>
            </div>
          </div>

          {/* Client Planted Builds Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
              <Image
                src="/images/scapes/seiryu-stone-rotala-carpet.jpg"
                alt="Seiryu stone and red Rotala planted tank"
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
              <Image
                src="/images/scapes/dragon-stone-canyon-planted.jpg"
                alt="Dragon stone canyon planted aquascape"
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]">
              <Image
                src="/images/scapes/nano-driftwood-planted-cube.jpg"
                alt="Nano driftwood planted cube aquarium"
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Service Inclusions */}
          <div className="p-8 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#0F172A] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
              What Every Planted Care Visit Includes
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#475569]">
              {service.inclusions.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#15803D] mt-0.5 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTAs */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Elevate Your Nature Aquarium
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Book a one-time botanical detailing visit or request our monthly Planted Care plan (₹2,999/mo).
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                service="PLANTED AQUARIUM CARE"
                tankType="Planted"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Book Planted Care
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'd like to book specialist planted aquarium care in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-lg bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="px-6 py-3.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-white hover:text-[#4ADE80] flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4ADE80]" />
                <span>Call: {BRAND.phoneDisplay}</span>
              </a>
            </div>

            <div className="text-[11px] text-slate-400 pt-1">
              Starting from. Final pricing depends on tank size, condition and service scope.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
