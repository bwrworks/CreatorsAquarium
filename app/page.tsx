import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  CheckCircle2,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { BRAND, SERVICE_AREA, SERVICE_HUBS, getWhatsAppUrl } from "@/lib/constants";
import { GALLERY_ITEMS } from "@/lib/data/gallery";
import { BENGALURU_AREAS } from "@/lib/data/areas";
import { FAQS } from "@/lib/data/faqs";
import { TankSizeSelector } from "@/components/ui/TankSizeSelector";
import { HeroShowcase } from "@/components/ui/HeroShowcase";
import { ServiceReportCard } from "@/components/ui/ServiceReportCard";
import { BuildCaseStudies } from "@/components/ui/ReviewSection";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { BASE_URL, generateFAQSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Custom Aquarium Design, Setup & Maintenance in Kammanahalli, North Bengaluru",
  description:
    "Creators Aquarium designs, builds, and installs custom freshwater, planted, and marine fish aquariums from 1 ft to 6 ft, with scheduled water changes and digital testing reports across North & East Bengaluru, within 15 km of Kammanahalli.",
  alternates: {
    canonical: BASE_URL,
  },
};

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Creators Aquarium",
    url: BASE_URL,
    description:
      "Custom aquarium design, turnkey setup from 1 ft to 6 ft, and scheduled ongoing maintenance across Bengaluru.",
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      logo: `${BASE_URL}/brand/icon.png`,
    },
  };

  const faqJsonLd = generateFAQSchema(FAQS);
  const heroScapes = GALLERY_ITEMS.filter((item) => item.category !== "Hardscape");
  const clientScapesPreview = GALLERY_ITEMS.slice(0, 6);
  const areaSlugByName = new Map(BENGALURU_AREAS.map((a) => [a.name, a.slug]));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="bg-white text-[#0A0A0A] w-full">
        {/* 1. HERO */}
        <section className="relative w-full border-b border-neutral-200 py-10 lg:py-14 bg-gradient-to-b from-white to-neutral-50">
          <div className="w-full px-4 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A]">
                  <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
                  North &amp; East Bengaluru · Based in Kammanahalli
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-5xl font-serif text-[#0A0A0A] tracking-tight leading-[1.15] font-bold">
                    Living Aquariums, Built &amp; Maintained Properly.
                  </h1>
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
                    Custom freshwater, planted, and marine fish aquariums from 1 ft to 6 ft—plus scheduled cleaning, AMC plans, and safe tank relocation across North &amp; East Bengaluru.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-lg pt-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>Custom Setups (1 ft – 6 ft)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>Cleaning from ₹1,000 / visit + transportation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>Monthly AMC from ₹1,499 + transportation</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>WhatsApp Water Reports</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <OpenQuoteModalButton
                    service="NEW SETUP"
                    className="px-6 py-3.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <span>Book Assessment / Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </OpenQuoteModalButton>

                  <a
                    href="#sample-report"
                    className="px-5 py-3.5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-[#0A0A0A] text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-xs"
                  >
                    <span>See Sample Report</span>
                  </a>

                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                    className="px-3 py-3 text-[#0A0A0A] hover:underline text-xs font-bold tracking-wide flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <HeroShowcase items={heroScapes} />
            </div>
          </div>
        </section>

        {/* 2. DIGITAL SERVICE REPORT & BIOLOGICAL METHOD */}
        <section className="py-12 border-b border-neutral-200 bg-white">
          <div className="w-full px-4 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  EVERY VISIT DOCUMENTED
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                  Water Testing, Safe Bio-Care &amp; Digital Reports
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  During every service visit, we replace 25%–35% treated water rather than draining the entire tank, rinse filter biomedia only in removed tank water to protect beneficial bacteria, and test pH, TDS, KH, nitrate, and temperature before sending your digital log on WhatsApp.
                </p>

                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0A0A0A]">
                    <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                    <span>On-Site Leak Test &amp; Workmanship Policy</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Every custom tank we install is water-filled and inspected on site for silicone seam integrity and leak-free plumbing connections before final handover.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold uppercase tracking-wider">
                  <Link
                    href="/maintenance"
                    className="inline-flex items-center gap-1.5 text-[#0A0A0A] hover:underline"
                  >
                    <span>Explore Maintenance &amp; AMC Plans</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/setup"
                    className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-[#0A0A0A] hover:underline"
                  >
                    <span>Custom Setups (1 ft – 6 ft)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ServiceReportCard />
              </div>
            </div>
          </div>
        </section>

        {/* 3. REAL CLIENT AQUASCAPES */}
        <section className="py-12 border-b border-neutral-200 bg-neutral-50">
          <div className="w-full px-4 sm:px-8 lg:px-14 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  OUR WORK · PHOTOGRAPHED TANKS
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                  Recent Aquascapes &amp; Biotopes
                </h2>
              </div>

              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A] hover:underline uppercase tracking-wider"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clientScapesPreview.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-white border border-neutral-200 hover:border-[#0A0A0A] overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 440px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] uppercase font-bold text-[#0A0A0A]">
                        {item.category}
                      </div>
                    </div>

                    <div className="p-5 space-y-1.5">
                      <span className="text-[11px] text-neutral-500 font-semibold">
                        {item.tankSpec}
                      </span>
                      <h3 className="text-base font-serif text-[#0A0A0A] font-bold">
                        {item.title}
                      </h3>
                      <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-1">
                    <Link
                      href="/gallery"
                      className="text-xs font-bold text-[#0A0A0A] hover:underline uppercase tracking-wider inline-flex items-center gap-1"
                    >
                      <span>View Build Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. REAL BUILD BREAKDOWNS */}
        <BuildCaseStudies />

        {/* 5. TANK SIZE CONFIGURATOR */}
        <section className="py-12 border-b border-neutral-200 bg-white">
          <div className="w-full px-4 sm:px-8 lg:px-14 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                CUSTOM TANK PLANNER
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                Pick Your Tank Size (1 ft to 6 ft)
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                Check typical dimensions and filtration specs for freshwater, planted, or marine fish setups, then request an itemized quote.
              </p>
            </div>

            <TankSizeSelector />
          </div>
        </section>

        {/* 6. SERVICE AREA · 15 KM RADIUS & FAQ */}
        <section id="faq" className="py-12 bg-neutral-50 border-b border-neutral-200">
          <div className="w-full px-4 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  SERVICE AREA · 15 KM RADIUS
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0A0A0A] font-bold">
                  Based in Kammanahalli, Serving North &amp; East Bengaluru
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600">
                  {SERVICE_AREA.summary} Homes, apartments, clinics, and offices served 7 days a week ({BRAND.hours}). Select a major hub below for local water and tank notes — nearby neighbourhoods within the radius are covered too, just ask:
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {SERVICE_HUBS.map((areaName) => {
                  const slug = areaSlugByName.get(areaName);
                  if (slug) {
                    return (
                      <Link
                        key={areaName}
                        href={`/areas/${slug}`}
                        className="px-3 py-1.5 rounded-lg bg-[#0A0A0A] text-white hover:bg-neutral-800 text-xs font-semibold transition-colors"
                      >
                        {areaName} →
                      </Link>
                    );
                  }
                  return (
                    <span
                      key={areaName}
                      className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-medium text-[#0A0A0A]"
                    >
                      {areaName}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  FREQUENTLY ASKED QUESTIONS
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0A0A0A] font-bold">
                  Quick Answers Before You Book
                </h2>
              </div>

              <FAQAccordion faqs={FAQS} />
            </div>
          </div>
        </section>

        {/* 7. FINAL CONVERSION STRIP */}
        <section className="py-12 bg-[#0A0A0A] text-white">
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="text-2xl sm:text-4xl font-serif text-white leading-tight font-bold">
              Share Your Space or Tank Photos for an Upfront Quote
            </h2>
            <p className="text-sm text-neutral-300 max-w-lg mx-auto">
              Book through our structured intake form with dimensions, budget, and tank photos—or message directly on WhatsApp.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-lg bg-white hover:bg-neutral-200 text-[#0A0A0A] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>Open Booking Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'd like to discuss a custom aquarium setup or maintenance quote in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Photos</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
