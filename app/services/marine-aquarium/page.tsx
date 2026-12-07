import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Phone, Waves, Gauge, Droplets, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateServiceSchema, generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Marine Fish-Only Saltwater Aquarium Care Bengaluru",
  description:
    "Disciplined marine fish-only saltwater aquarium maintenance in Bengaluru. Protein skimmer care, optical refractometer salinity calibration, and sump hygiene from ₹2,499/visit.",
  keywords: [
    "marine aquarium maintenance Bangalore",
    "saltwater fish tank service Bengaluru",
    "protein skimmer cleaning Bangalore",
    "marine aquarium setup Bangalore",
    "saltwater aquarium maintenance Bengaluru",
    "fish only marine tank care Bangalore",
  ],
  alternates: {
    canonical: `${BASE_URL}/services/marine-aquarium`,
  },
  openGraph: {
    title: "Marine Fish-Only Saltwater Aquarium Care Bengaluru | Creators Aquarium",
    description:
      "Disciplined marine fish-only saltwater aquarium care in Bengaluru. Salinity calibration, protein skimmer maintenance, and sump hygiene from ₹2,499.",
    url: `${BASE_URL}/services/marine-aquarium`,
    images: [`${BASE_URL}/images/service-marine.jpg`],
  },
};

export default function MarineAquariumPage() {
  const service = SERVICES.find((s) => s.slug === "marine-aquarium")!;

  const serviceJsonLd = generateServiceSchema({
    name: "Marine Fish-Only Aquarium Care",
    description: service.fullDescription,
    url: "/services/marine-aquarium",
    image: `${BASE_URL}${service.image}`,
    startingPrice: "2499",
    category: "Marine Aquarium Maintenance",
  });

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Marine Fish-Only Care", url: "/services/marine-aquarium" },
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
              SALTWATER SPECIALIZATION
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Marine Fish-Only Aquarium Care
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Strict water chemistry discipline, optical refractometer salinity calibration, protein skimmer overhaul, and sump hygiene for saltwater fish-only ecosystems across Bengaluru.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/8] w-full rounded-2xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-lg">
            <Image
              src={service.image}
              alt="Marine fish-only saltwater aquarium in executive Bengaluru setting"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 px-4 py-2 rounded-lg bg-white/95 backdrop-blur-sm border border-[#DCE4DF] text-xs text-[#0284C7] font-mono font-bold shadow-xs">
              Starting from ₹2,499 / visit
            </div>
          </div>

          {/* Fish-Only Standards Notice */}
          <div className="p-7 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0369A1]">
              <ShieldCheck className="w-5 h-5" />
              <span>Fish-Only Saltwater Standards</span>
            </div>
            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
              Creators Aquarium adheres strictly to ethical standards for ornamental fishkeeping. Our marine services are dedicated to <strong>fish-only saltwater systems</strong> using legally compliant ornamental fish, high-grade synthetic saltwater, and natural or macro rock hardscaping. We do not market or service live coral reef systems.
            </p>
          </div>

          {/* Marine Care Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0284C7]">
                <Gauge className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Salinity Calibration</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Precision salinity checks using optical refractometers. Controlled top-offs to counter evaporation salinity swings.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#0284C7]">
                <Waves className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Skimmer &amp; Sump Hygiene</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Protein skimmer collection cup wash, neck scrubbing, venturi air valve unclogging, and sump detritus siphoning.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                <Droplets className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-serif text-[#0F172A] font-bold">Synthetic Saltwater Matching</h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                RO/DI purified water mixed with marine salts, pre-aerated and temperature-matched prior to water changes.
              </p>
            </div>
          </div>

          {/* Service Inclusions */}
          <div className="p-8 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#0F172A] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
              What Every Marine Fish-Only Visit Includes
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
              Maintain Your Marine System with Confidence
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Book an individual marine inspection visit (from ₹2,499) or our bi-weekly Marine Care plan (₹3,999/mo).
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                service="MARINE FISH-ONLY CARE"
                tankType="Marine Fish-Only"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Book Marine Care
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'd like to book marine fish-only maintenance in Bengaluru."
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
