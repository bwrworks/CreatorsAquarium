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
  Truck,
  Compass,
  FileCheck2,
  ShieldCheck,
  Layers,
  MapPin,
} from "lucide-react";
import { BRAND, BENGALURU_LOCALITIES, getWhatsAppUrl } from "@/lib/constants";
import { TURNKEY_STEPS } from "@/lib/data/setup";
import { GALLERY_ITEMS } from "@/lib/data/gallery";
import { FAQS } from "@/lib/data/faqs";
import { TankSizeSelector } from "@/components/ui/TankSizeSelector";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ServiceReportCard } from "@/components/ui/ServiceReportCard";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { BASE_URL } from "@/lib/seo";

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

  const whatWeDo = [
    {
      step: "01",
      title: "Custom Aquarium Design & Setup",
      subtitle: "Turnkey 1 ft – 6 ft Builds",
      desc: "End-to-end tank fabrication, custom moisture-sealed cabinetry, canister or sump plumbing, lighting, and natural aquascaping installed in your space.",
      price: "Setup labour from ₹2,999",
      icon: Sparkles,
      href: "/setup",
      cta: "Explore Custom Setups",
    },
    {
      step: "02",
      title: "Scheduled Maintenance & Cleaning",
      subtitle: "Routine & Deep Overhauls",
      desc: "Controlled partial water changes, algae scrubbing, glass detailing, filter overhaul, and water chemistry testing with a WhatsApp report after every visit.",
      price: "Visits from ₹799 · AMC from ₹1,499/mo",
      icon: Wrench,
      href: "/maintenance",
      cta: "View Maintenance & Pricing",
    },
    {
      step: "03",
      title: "Safe Relocation & Rebuilds",
      subtitle: "Intra-Bengaluru Transit",
      desc: "Structured aquarium shifting across Bengaluru using aerated livestock containers, wet biological media preservation, and full re-commissioning.",
      price: "Relocation from ₹1,999",
      icon: Truck,
      href: "/services/relocation",
      cta: "Explore Relocation",
    },
  ];

  const whyPillars = [
    {
      title: "Tailored to Your Space",
      desc: "Sized from 1 ft desktop cubes to 6 ft living-room and office focal displays with matching cabinetry.",
      icon: Compass,
    },
    {
      title: "Complete Turnkey Scope",
      desc: "Low-iron glass, filtration, lighting, substrate, driftwood/stone hardscape, and commissioning handled by one team.",
      icon: Layers,
    },
    {
      title: "Biological Safety First",
      desc: "No harsh 100% flushes or abrasive pads. Partial, conditioned water changes protect beneficial bacteria and fish.",
      icon: ShieldCheck,
    },
    {
      title: "WhatsApp Service Reports",
      desc: "Upfront itemized quotes before work starts, plus digital pH, TDS, temperature, and checklist logs after each visit.",
      icon: FileCheck2,
    },
  ];

  const clientScapesPreview = GALLERY_ITEMS.filter((item) => item.isClientBuild).slice(0, 6);
  const faqPreview = FAQS.slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <div className="bg-[#F8FAF8] text-[#0F172A] w-full">
        {/* 1. EDITORIAL GALLERY HERO */}
        <section className="relative w-full border-b border-[#DCE4DF] py-12 lg:py-20 bg-gradient-to-b from-white via-[#F8FAF8] to-[#EFF4F1]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.12em] text-[#065F46]">
                  <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                  Bengaluru&apos;s Custom Aquarium &amp; Care Studio
                </div>

                <div className="space-y-4">
                  <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-[1.12] font-bold">
                    Living Aquariums, Designed &amp; Maintained with Discipline.
                  </h1>
                  <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                    We design, source, build, and install bespoke freshwater, planted, and marine fish-only aquariums from 1 ft to 6 ft—and keep them thriving across Bengaluru.
                  </p>
                </div>

                {/* Clear Service Proof Points */}
                <div className="grid grid-cols-2 gap-3 max-w-lg pt-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] flex-shrink-0" />
                    <span>Turnkey Setups (1 ft – 6 ft)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] flex-shrink-0" />
                    <span>Cleaning from ₹799 / visit</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] flex-shrink-0" />
                    <span>Monthly AMC from ₹1,499</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] flex-shrink-0" />
                    <span>Digital Water Reports</span>
                  </div>
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <OpenQuoteModalButton
                    service="NEW SETUP"
                    className="px-6 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-md shadow-emerald-900/10 cursor-pointer"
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
                    className="px-6 py-3.5 rounded-lg bg-white hover:bg-[#EFF4F1] border border-[#DCE4DF] hover:border-[#15803D]/50 text-[#0F172A] text-xs font-bold tracking-wider uppercase transition-colors flex items-center gap-2 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#15803D]" />
                    <span>WhatsApp Photos</span>
                  </a>

                  <a
                    href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                    className="px-4 py-3.5 rounded-lg text-[#0284C7] hover:text-[#0369A1] text-xs font-bold tracking-wide flex items-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Real Client Scapes Collage */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-xl">
                  <Image
                    src="/images/scapes/moss-mountain-planted-aquascape.jpg"
                    alt="Creators Aquarium Moss Mountain Planted Aquascape built in Bengaluru"
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F2A]/85 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#15803D] shadow-xs">
                    Client Installation · Bengaluru
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#4ADE80] font-bold block">
                        Planted Nature Aquascape
                      </span>
                      <span className="font-serif text-base sm:text-lg font-bold">
                        Moss Mountain Forest Scape
                      </span>
                    </div>
                    <Link
                      href="/gallery"
                      className="px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white text-[#0F172A] text-[11px] font-bold transition-colors flex-shrink-0"
                    >
                      All Scapes →
                    </Link>
                  </div>
                </div>

                {/* 3 Real Client Scape Thumbnails */}
                <div className="grid grid-cols-3 gap-3">
                  <Link
                    href="/gallery"
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]"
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
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]"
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
                    className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A]"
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

        {/* 2. CORE SERVICES */}
        <section className="py-16 lg:py-20 border-b border-[#DCE4DF] bg-white">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                  WHAT WE DO
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                  Complete Lifecycle Aquarium Care
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  Whether you are planning a brand-new centerpiece or restoring an existing tank, our technicians handle every step.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#15803D] hover:text-[#166534] uppercase tracking-wider"
              >
                <span>Compare All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {whatWeDo.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-[#F8FAF8] border border-[#DCE4DF] hover:border-[#15803D]/50 p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xl font-extrabold text-[#0284C7]">
                        {item.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#DCE4DF] flex items-center justify-center text-[#15803D] shadow-2xs">
                        <item.icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#64748B]">
                        {item.subtitle}
                      </span>
                      <h3 className="text-xl font-serif text-[#0F172A] font-bold mt-0.5">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCE4DF] space-y-3">
                    <div className="text-xs font-bold text-[#15803D]">{item.price}</div>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:text-[#15803D] uppercase tracking-wider transition-colors"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. REAL CLIENT AQUASCAPES GALLERY PREVIEW */}
        <section className="py-16 lg:py-20 border-b border-[#DCE4DF] bg-[#F8FAF8]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                  PORTFOLIO · REAL INSTALLATIONS
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                  Recent Client Aquascapes
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  Actual planted, biotope, and freshwater setups designed and maintained for homes and offices.
                </p>
              </div>

              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#15803D] hover:text-[#166534] uppercase tracking-wider transition-colors"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {clientScapesPreview.map((item) => (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1F2A]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm text-[10px] uppercase font-bold text-[#0F172A] shadow-xs">
                        {item.category}
                      </div>
                    </div>

                    <div className="p-5 space-y-1.5">
                      <span className="text-[11px] text-[#0284C7] font-semibold">
                        {item.tankSpec}
                      </span>
                      <h3 className="text-base font-serif text-[#0F172A] font-bold group-hover:text-[#15803D] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <OpenQuoteModalButton
                      service={`NEW SETUP: ${item.title}`}
                      tankType={item.category === "Freshwater" ? "Freshwater" : "Planted"}
                      className="text-xs font-bold text-[#15803D] hover:text-[#166534] uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Request Similar Setup</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </OpenQuoteModalButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BUILD YOUR AQUARIUM (INTERACTIVE SIZE CONFIGURATOR) */}
        <section className="py-16 lg:py-20 border-b border-[#DCE4DF] bg-[#EFF4F1]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                CUSTOM CONFIGURATION
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                Choose Your Tank Size (1 ft to 6 ft)
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Pick a footprint to preview typical specifications, then request an itemized turnkey quotation.
              </p>
            </div>

            <TankSizeSelector />
          </div>
        </section>

        {/* 5. BEFORE & AFTER TRANSFORMATION */}
        <section className="py-16 lg:py-20 border-b border-[#DCE4DF] bg-white">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                DEEP CLEANING &amp; RESTORATION
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                From Overgrown Algae to Crystal Clarity
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                We restore neglected freshwater and planted aquariums safely—without crashing biological filtration.
              </p>
            </div>

            <BeforeAfterSlider />
          </div>
        </section>

        {/* 6. WHY CREATORS & TURNKEY PROCESS */}
        <section className="py-16 lg:py-20 border-b border-[#DCE4DF] bg-[#F8FAF8]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
            <div className="space-y-10">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                  OUR SERVICE STANDARDS
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                  Why Bengaluru Tank Owners Choose Us
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {whyPillars.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-[#DCE4DF] shadow-xs space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#15803D]">
                      <p.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-serif text-[#0F172A] font-bold">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 8-Step Journey Compact */}
            <div className="space-y-8 pt-10 border-t border-[#DCE4DF]">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                  TURNKEY WORKFLOW
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
                  From First Consultation to Handover
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {TURNKEY_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl bg-white border border-[#DCE4DF] p-5 space-y-1.5"
                  >
                    <span className="font-mono text-lg font-extrabold text-[#0284C7] block">
                      {s.step}
                    </span>
                    <h3 className="text-sm sm:text-base font-serif text-[#0F172A] font-bold">
                      {s.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. MAINTENANCE PRICING & DIGITAL REPORT SHOWCASE */}
        <section className="py-16 lg:py-20 border-b border-[#DCE4DF] bg-[#EFF4F1]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                    TRANSPARENT CARE &amp; AMC PLANS
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                    Disciplined Maintenance. Zero Guesswork.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    Book a single routine or deep-clean visit, or put your tank on an effortless monthly schedule with documented water testing after every visit.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-white border border-[#DCE4DF] space-y-1 shadow-xs">
                    <span className="text-[10px] uppercase font-bold text-[#64748B]">
                      Single Visits
                    </span>
                    <span className="text-2xl font-bold text-[#15803D] block">
                      From ₹799<span className="text-xs text-[#64748B] font-normal">/visit</span>
                    </span>
                    <span className="text-[11px] text-[#475569]">
                      Routine &amp; deep cleaning
                    </span>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-[#15803D]/50 ring-1 ring-[#15803D]/15 space-y-1 shadow-xs">
                    <span className="text-[10px] uppercase font-bold text-[#15803D]">
                      Monthly AMC Plans
                    </span>
                    <span className="text-2xl font-bold text-[#0F172A] block">
                      From ₹1,499<span className="text-xs text-[#64748B] font-normal">/mo</span>
                    </span>
                    <span className="text-[11px] text-[#475569]">
                      Freshwater, Planted &amp; Marine
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/maintenance"
                    className="px-5 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Maintenance Services
                  </Link>

                  <Link
                    href="/maintenance-plans"
                    className="px-5 py-3 rounded-lg bg-white hover:bg-[#F8FAF8] border border-[#DCE4DF] text-xs font-bold uppercase tracking-wider text-[#0F172A] transition-colors"
                  >
                    Compare Monthly Plans
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ServiceReportCard />
              </div>
            </div>
          </div>
        </section>

        {/* 8. BENGALURU COVERAGE & FAQ PREVIEW */}
        <section className="py-16 lg:py-20 bg-white border-b border-[#DCE4DF]">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Bengaluru Service Areas */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  BENGALURU SERVICE COVERAGE
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
                  Technician Dispatch Across Bengaluru
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  Residential apartments, villas, clinics, and corporate offices covered 7 days a week (9:00 AM – 7:30 PM).
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {BENGALURU_LOCALITIES.filter((l) => l !== "Other Bengaluru Area").map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-lg bg-[#F8FAF8] border border-[#DCE4DF] text-xs font-medium text-[#334155]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick FAQ Preview */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                    COMMON QUESTIONS
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#0F172A] font-bold">
                    Quick Answers
                  </h2>
                </div>
                <Link
                  href="/faq"
                  className="text-xs font-bold text-[#15803D] hover:text-[#166534] uppercase tracking-wider"
                >
                  All FAQs →
                </Link>
              </div>

              <div className="space-y-3">
                {faqPreview.map((faq) => (
                  <div
                    key={faq.question}
                    className="p-5 rounded-xl bg-[#F8FAF8] border border-[#DCE4DF] space-y-1.5"
                  >
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {faq.question}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. FINAL CONVERSION CTA BAND (DEEP OCEAN SLATE CONTRAST) */}
        <section className="py-16 lg:py-20 bg-[#0B1F2A] text-white">
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4ADE80]">
              READY TO GET STARTED?
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif text-white leading-tight font-bold">
              Get Your Firm Quote Today
            </h2>

            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Send photos of your room space or current aquarium on WhatsApp, or book a call back with our Bengaluru team.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <OpenQuoteModalButton
                service="NEW SETUP"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-lg flex items-center gap-2"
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
                className="px-7 py-3.5 rounded-lg bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D]" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, "")}`}
                className="px-6 py-3.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4ADE80]" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
