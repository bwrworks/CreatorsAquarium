import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  CheckCircle2,
  Sparkles,
  Wrench,
  MapPin,
} from "lucide-react";
import { BRAND, BENGALURU_LOCALITIES, getWhatsAppUrl } from "@/lib/constants";
import { GALLERY_ITEMS } from "@/lib/data/gallery";
import { FAQS } from "@/lib/data/faqs";
import { VERIFIED_REVIEWS } from "@/lib/data/reviews";
import { TankSizeSelector } from "@/components/ui/TankSizeSelector";
import { ServiceReportCard } from "@/components/ui/ServiceReportCard";
import { ReviewSection } from "@/components/ui/ReviewSection";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { BASE_URL, generateFAQSchema, generateReviewSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Custom Aquarium Design, Turnkey Setup & Maintenance Bengaluru",
  description:
    "Creators Aquarium designs, sources, builds, and installs custom aquariums from 1 ft to 6 ft, then provides disciplined ongoing care across Bengaluru.",
  keywords: [
    "custom aquarium Bangalore",
    "aquarium setup Bengaluru",
    "aquarium maintenance Bangalore",
    "fish tank cleaning Bengaluru",
    "turnkey aquarium installation Bangalore",
    "planted aquarium Bangalore",
    "marine aquarium Bangalore",
  ],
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
      "Custom aquarium design, turnkey setup from 1 ft to 6 ft, and professional ongoing maintenance across Bengaluru.",
    publisher: {
      "@type": "Organization",
      name: BRAND.name,
      logo: `${BASE_URL}/brand/icon.png`,
    },
  };

  const faqJsonLd = generateFAQSchema(FAQS);
  const reviewJsonLd = generateReviewSchema(VERIFIED_REVIEWS);
  const clientScapesPreview = GALLERY_ITEMS.slice(0, 6);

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
      {reviewJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewJsonLd) }}
        />
      )}

      <div className="bg-white text-[#0A0A0A] w-full">
        {/* 1. HERO */}
        <section className="relative w-full border-b border-neutral-200 py-12 lg:py-18 bg-gradient-to-b from-white to-neutral-50">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A]">
                  <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" />
                  Bengaluru Custom Aquariums &amp; Maintenance
                </div>

                <div className="space-y-4">
                  <h1 className="text-3xl sm:text-5xl font-serif text-[#0A0A0A] tracking-tight leading-[1.15] font-bold">
                    Living Aquariums, Built &amp; Maintained Properly.
                  </h1>
                  <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
                    Custom freshwater, planted, and marine fish-only aquariums from 1 ft to 6 ft—plus scheduled cleaning, AMC plans, and safe tank relocation across Bengaluru.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-lg pt-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>Custom Setups (1 ft – 6 ft)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>Cleaning from ₹799 / visit</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>Monthly AMC from ₹1,499</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] flex-shrink-0" />
                    <span>WhatsApp Water Reports</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <OpenQuoteModalButton
                    service="NEW SETUP"
                    className="px-6 py-3.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <span>Get Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </OpenQuoteModalButton>

                  <a
                    href={getWhatsAppUrl(
                      "Hi Creators Aquarium, I would like a quote for aquarium setup or maintenance in Bengaluru."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-[#0A0A0A] text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Photos</span>
                  </a>

                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                    className="px-3 py-3.5 text-[#0A0A0A] hover:underline text-xs font-bold tracking-wide flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right: Real Client Scapes Collage */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 bg-black shadow-xl">
                  <Image
                    src="/images/scapes/moss-mountain-planted-aquascape.jpg"
                    alt="Creators Aquarium Moss Mountain Planted Aquascape"
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#0A0A0A] shadow-xs">
                    Actual Client Build
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-neutral-300 font-bold block">
                        Planted Nature Aquascape
                      </span>
                      <span className="font-serif text-base sm:text-lg font-bold">
                        Moss Mountain Forest Scape
                      </span>
                    </div>
                    <Link
                      href="/gallery"
                      className="px-3 py-1.5 rounded-lg bg-white hover:bg-neutral-200 text-[#0A0A0A] text-[11px] font-bold transition-colors flex-shrink-0"
                    >
                      View All 7 Builds →
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <Link
                    href="/gallery"
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200 bg-black"
                  >
                    <Image
                      src="/images/scapes/seiryu-stone-rotala-carpet.jpg"
                      alt="Seiryu stone and red Rotala planted aquarium"
                      fill
                      sizes="220px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <Link
                    href="/gallery"
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200 bg-black"
                  >
                    <Image
                      src="/images/scapes/nano-driftwood-planted-cube.jpg"
                      alt="Nano driftwood planted cube aquarium"
                      fill
                      sizes="220px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <Link
                    href="/gallery"
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-neutral-200 bg-black"
                  >
                    <Image
                      src="/images/scapes/dragon-stone-canyon-planted.jpg"
                      alt="Dragon stone canyon planted aquarium"
                      fill
                      sizes="220px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TWO CLEAR PATHS */}
        <section className="py-14 lg:py-16 border-b border-neutral-200 bg-white">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-[#0A0A0A] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-md bg-[#0A0A0A] text-[11px] font-bold uppercase tracking-wider text-white">
                      Want a New Tank?
                    </span>
                    <Sparkles className="w-5 h-5 text-[#0A0A0A]" />
                  </div>
                  <h2 className="text-2xl font-serif text-[#0A0A0A] font-bold">
                    Custom Aquarium Design &amp; Setup
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Low-iron glass tanks, moisture-sealed cabinets, canister/sump filtration, lighting, and natural hardscape installed end-to-end from 1 ft to 6 ft.
                  </p>
                  <div className="text-xs font-bold text-[#0A0A0A]">
                    Setup labour from ₹2,999 · Full custom builds quoted upfront
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/setup"
                    className="px-5 py-2.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Explore Setups &amp; Sizes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <OpenQuoteModalButton
                    service="NEW SETUP"
                    className="px-5 py-2.5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] cursor-pointer"
                  >
                    Get Setup Quote
                  </OpenQuoteModalButton>
                </div>
              </div>

              <div className="rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-[#0A0A0A] p-7 sm:p-8 flex flex-col justify-between space-y-6 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-md bg-white border border-neutral-300 text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                      Already Have a Tank?
                    </span>
                    <Wrench className="w-5 h-5 text-[#0A0A0A]" />
                  </div>
                  <h2 className="text-2xl font-serif text-[#0A0A0A] font-bold">
                    Cleaning, Monthly Plans &amp; Relocation
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Partial water changes, algae scrubbing, filter cleaning, CO₂ &amp; salinity tuning, and safe intra-Bengaluru shifting—without crashing your tank&apos;s bio-cycle.
                  </p>
                  <div className="text-xs font-bold text-[#0A0A0A]">
                    Visits from ₹799 · Monthly AMC from ₹1,499/mo · Moving from ₹1,999
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/maintenance"
                    className="px-5 py-2.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>See Services &amp; Plans</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <OpenQuoteModalButton
                    service="AQUARIUM MAINTENANCE"
                    className="px-5 py-2.5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] cursor-pointer"
                  >
                    Book a Visit
                  </OpenQuoteModalButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. REAL CLIENT AQUASCAPES */}
        <section className="py-16 border-b border-neutral-200 bg-neutral-50">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  OUR WORK · REAL CLIENT TANKS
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
                        sizes="(max-width: 768px) 100vw, 400px"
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
                    <OpenQuoteModalButton
                      service={`NEW SETUP: ${item.title}`}
                      tankType={item.category === "Freshwater" ? "Freshwater" : "Planted"}
                      className="text-xs font-bold text-[#0A0A0A] hover:underline uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Request Similar Tank</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </OpenQuoteModalButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. TANK SIZE CONFIGURATOR */}
        <section className="py-16 border-b border-neutral-200 bg-white">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                CUSTOM TANK PLANNER
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                Pick Your Tank Size (1 ft to 6 ft)
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                Check typical dimensions and equipment specs, then request an itemized quote.
              </p>
            </div>

            <TankSizeSelector />
          </div>
        </section>

        {/* 5. DIGITAL SERVICE REPORT & TRANSPARENCY */}
        <section className="py-16 border-b border-neutral-200 bg-neutral-50">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                  EVERY VISIT DOCUMENTED
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                  Water Testing &amp; Digital Reports Included
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Unlike informal cleaners who flush 100% of your water, we measure pH, TDS, temperature, and nitrate, clean media safely in tank water, and send a full checklist summary to your WhatsApp.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-neutral-200">
                    <span className="text-[10px] uppercase font-bold text-neutral-500 block">
                      Single Visits
                    </span>
                    <span className="text-2xl font-bold text-[#0A0A0A]">
                      From ₹799
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0A0A0A] text-white">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                      Monthly AMCs
                    </span>
                    <span className="text-2xl font-bold text-white">
                      From ₹1,499
                    </span>
                  </div>
                </div>

                <Link
                  href="/maintenance"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>View Maintenance &amp; AMC Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-7">
                <ServiceReportCard />
              </div>
            </div>
          </div>
        </section>

        {/* 6. CLIENT REVIEWS & PHOTO UPLOAD */}
        <ReviewSection initialReviews={VERIFIED_REVIEWS} />

        {/* 7. BENGALURU COVERAGE & FAQ */}
        <section id="faq" className="py-16 bg-neutral-50 border-b border-neutral-200">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  BENGALURU COVERAGE
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0A0A0A] font-bold">
                  On-Site Visits Across Bengaluru
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Homes, apartments, clinics, and offices served 7 days a week ({BRAND.hours}).
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {BENGALURU_LOCALITIES.filter((l) => l !== "Other Bengaluru Area").map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-medium text-[#0A0A0A]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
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

        {/* 8. FINAL CONVERSION CTA */}
        <section className="py-16 bg-[#0A0A0A] text-white">
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-serif text-white leading-tight font-bold">
              Ready for a Quote?
            </h2>
            <p className="text-sm text-neutral-300 max-w-md mx-auto">
              Send photos of your space or current tank on WhatsApp—we&apos;ll reply with an itemized quote before scheduling.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <OpenQuoteModalButton
                service="NEW SETUP"
                className="px-7 py-3.5 rounded-lg bg-white hover:bg-neutral-200 text-[#0A0A0A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I'd like to discuss a custom aquarium setup or maintenance quote in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="px-6 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
