import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle2, XCircle, MessageCircle, Phone } from "lucide-react";
import { SERVICES } from "@/lib/data/services";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateServiceSchema, generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Custom Aquarium Setup & Installation Bengaluru",
  description:
    "Turnkey custom aquarium setup, cabinet leveling, precision plumbing manifold, soil grading, and biological cycling in Bengaluru homes and offices from ₹2,999.",
  keywords: [
    "aquarium setup Bangalore",
    "custom fish tank installation Bengaluru",
    "rimless aquarium setup Bangalore",
    "sump installation Bangalore",
    "commercial aquarium setup Bengaluru",
    "freshwater aquarium setup Bangalore",
    "nature aquarium installation",
  ],
  alternates: {
    canonical: `${BASE_URL}/services/setup`,
  },
  openGraph: {
    title: "Custom Aquarium Setup & Installation Bengaluru | Creators Aquarium",
    description:
      "Turnkey aquarium setup for luxury homes and offices in Bengaluru. Precision plumbing, hardscaping, and biological commissioning.",
    url: `${BASE_URL}/services/setup`,
    images: [`${BASE_URL}/images/service-setup.jpg`],
  },
};

export default function SetupServicePage() {
  const service = SERVICES.find((s) => s.slug === "setup")!;

  const serviceJsonLd = generateServiceSchema({
    name: "Aquarium Setup & Commissioning",
    description: service.fullDescription,
    url: "/services/setup",
    image: `${BASE_URL}${service.image}`,
    startingPrice: "2999",
    category: "Aquarium Setup & Installation",
  });

  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Setup & Commissioning", url: "/services/setup" },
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
              TURNKEY INSTALLATION
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight font-bold">
              Aquarium Setup &amp; Commissioning
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Custom aquarium installation, precision plumbing, structural stand leveling, soil stratification, and initial biological commissioning across Bengaluru residences and offices.
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[16/8] w-full rounded-2xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-lg">
            <Image
              src={service.image}
              alt="Custom aquarium installation with plumbing manifold in Bengaluru"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 px-4 py-2 rounded-lg bg-white/95 backdrop-blur-sm border border-[#DCE4DF] text-xs text-[#15803D] font-mono font-bold shadow-xs">
              Setup labour from ₹2,999
            </div>
          </div>

          {/* Pricing Tiers for Setup Labour */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B]">
                Freshwater Community
              </span>
              <h2 className="text-xl font-serif text-[#0F172A] font-bold">Freshwater Setup</h2>
              <div className="text-2xl font-bold text-[#15803D]">
                from ₹2,999 <span className="text-xs text-[#64748B] font-normal">labour</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Cabinet leveling, filtration assembly, river gravel hardscaping, water conditioning, and biological seeding.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#15803D]/50 space-y-3 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#15803D]">
                Nature Aquascape
              </span>
              <h2 className="text-xl font-serif text-[#0F172A] font-bold">Planted Tank Setup</h2>
              <div className="text-2xl font-bold text-[#15803D]">
                from ₹6,999 <span className="text-xs text-[#64748B] font-normal">labour</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Aquasoil grading, stone/wood hardscaping, aquatic planting, CO₂ regulator tuning, and lighting calibration.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-[#DCE4DF] space-y-3 shadow-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#0284C7]">
                Saltwater Fish-Only
              </span>
              <h2 className="text-xl font-serif text-[#0F172A] font-bold">Marine Setup</h2>
              <div className="text-2xl font-bold text-[#15803D]">
                from ₹12,999 <span className="text-xs text-[#64748B] font-normal">labour</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Sump plumbing, skimmer commissioning, optical salinity calibration, macro rock structure bonding, and cycle establishment.
              </p>
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#0F172A] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                Installation Scope Included
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#475569]">
                {service.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#15803D] mt-0.5 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#64748B] flex items-center gap-2">
                <XCircle className="w-4 h-4 text-[#64748B]" />
                Not Included in Labour Fee
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#64748B]">
                {service.exclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#94A3B8] mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTAs */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Plan Your Aquarium Installation
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
              Discuss dimensions, aesthetic styles, and equipment options. We formulate a turnkey roadmap for your space.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <OpenQuoteModalButton
                service="AQUARIUM SETUP & INSTALLATION"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Setup Consultation
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'm planning a new aquarium setup in Bengaluru and would like consultation."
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
              Starting from. Final pricing depends on tank size, materials, and equipment specification.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
