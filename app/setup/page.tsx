import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle, Phone, CheckCircle2, Layers } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { AQUARIUM_TYPES, TURNKEY_INCLUSIONS } from "@/lib/data/setup";
import { TankSizeSelector } from "@/components/ui/TankSizeSelector";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Custom Aquarium Design & Turnkey Setup Bengaluru | 1ft to 6ft",
  description:
    "End-to-end custom aquarium design, sourcing, fabrication, and installation across Bengaluru. Freshwater community, planted nature aquascapes, and marine fish-only systems from 1 ft to 6 ft.",
  keywords: [
    "custom aquarium setup Bangalore",
    "aquarium design Bengaluru",
    "turnkey aquarium installation Bangalore",
    "planted aquarium setup Bengaluru",
    "marine aquarium setup Bangalore",
    "fish tank maker Bangalore",
    "custom fish tank cabinet Bengaluru",
  ],
  alternates: {
    canonical: `${BASE_URL}/setup`,
  },
  openGraph: {
    title: "Custom Aquarium Design & Turnkey Setup Bengaluru | Creators Aquarium",
    description:
      "From your first idea to a fully designed, installed, and commissioned aquarium. Custom setups from 1 ft to 6 ft across Bengaluru.",
    url: `${BASE_URL}/setup`,
    images: [`${BASE_URL}/images/scapes/moss-mountain-planted-aquascape.jpg`],
  },
};

export default function NewSetupPage() {
  const breadcrumbsJsonLd = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Custom Setup", url: "/setup" },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom Aquarium Design, Fabrication & Turnkey Setup",
    serviceType: "Aquarium Installation & Setup",
    description:
      "Full-service custom aquarium design, low-iron glass fabrication, cabinet manufacturing, plumbing, aquascaping, and on-site commissioning across Bengaluru.",
    provider: {
      "@type": "LocalBusiness",
      name: BRAND.name,
      telephone: BRAND.phone,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
    },
    url: `${BASE_URL}/setup`,
  };

  const setupShowcasePhotos = [
    {
      src: "/images/scapes/moss-mountain-planted-aquascape.jpg",
      label: "Moss Mountain Planted Build",
    },
    {
      src: "/images/scapes/dragon-stone-canyon-planted.jpg",
      label: "Dragon Stone Canyon Scape",
    },
    {
      src: "/images/scapes/discus-driftwood-river-biotope.jpg",
      label: "Discus & Driftwood River Biotope",
    },
  ];

  const labourTiers = [
    {
      title: "Freshwater Community Setup",
      price: "from ₹2,999",
      desc: "Cabinet leveling, filtration assembly, gravel/sand layout, water conditioning, and biological seeding.",
    },
    {
      title: "Planted Nature Aquascape",
      price: "from ₹6,999",
      desc: "Aquasoil grading, stone/driftwood hardscaping, aquatic planting, CO₂ regulator tuning, and lighting setup.",
    },
    {
      title: "Marine Fish-Only Setup",
      price: "from ₹12,999",
      desc: "Sump plumbing, skimmer commissioning, optical salinity calibration, rock bonding, and cycle start.",
    },
  ];

  const setupSteps = [
    {
      step: "01",
      title: "Consult & Measure",
      desc: "Share room photos and dimensions on WhatsApp; we recommend size, style, and filtration.",
    },
    {
      step: "02",
      title: "Itemized Quote",
      desc: "Approve exact glass, cabinet, lighting, and hardscape specifications before we start.",
    },
    {
      step: "03",
      title: "Build & Aquascape",
      desc: "We fabricate, deliver, level the stand, plumb filtration, scape, and test for leaks.",
    },
    {
      step: "04",
      title: "Cycle & Handover",
      desc: "Water parameters checked and lighting timers set—with clear guidance on when to add fish.",
    },
  ];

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

      <div className="bg-[#F8FAF8] text-[#0F172A] py-14 sm:py-18 w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16">
          {/* 1. HERO */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[11px] font-bold uppercase tracking-[0.14em] text-[#065F46]">
                CUSTOM AQUARIUM BUILDS · 1 FT TO 6 FT
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-[1.12] font-bold">
                Custom Aquariums, Built for Your Space.
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                We design, source, fabricate, and install complete freshwater, planted, and marine fish-only systems across Bengaluru—from compact desktop cubes to 6 ft living-room displays.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <OpenQuoteModalButton
                  service="NEW SETUP"
                  className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Request Setup Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </OpenQuoteModalButton>

                <a
                  href={getWhatsAppUrl(
                    "Hi Creators Aquarium, I would like a design consultation for a new custom aquarium setup in Bengaluru."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-lg bg-white hover:bg-[#EFF4F1] border border-[#DCE4DF] text-xs font-bold uppercase tracking-wider text-[#0F172A] flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#15803D]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {setupShowcasePhotos.map((photo, idx) => (
                <div
                  key={photo.src}
                  className={`relative rounded-xl overflow-hidden border border-[#DCE4DF] bg-[#0B1F2A] shadow-md ${
                    idx === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                    priority={idx === 0}
                  />
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-white/95 text-[10px] font-bold text-[#0F172A]">
                    {photo.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. ECOSYSTEM TYPES & STARTING LABOUR TIERS */}
          <div className="space-y-8 pt-12 border-t border-[#DCE4DF]">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                ECOSYSTEMS &amp; SETUP LABOUR
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                Three Setup Categories
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Already bought your own tank, or want a complete turnkey build? Setup labour rates start from:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {AQUARIUM_TYPES.map((type, idx) => {
                const labour = labourTiers[idx];
                return (
                  <div
                    key={type.id}
                    className="rounded-2xl bg-white border border-[#DCE4DF] hover:border-[#15803D]/50 p-7 flex flex-col justify-between shadow-xs space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-[#15803D]">
                          {type.subtitle}
                        </span>
                        <span className="text-xs font-bold text-[#0284C7]">
                          Labour {labour.price}
                        </span>
                      </div>
                      <h3 className="text-2xl font-serif text-[#0F172A] font-bold">
                        {type.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {type.description}
                      </p>
                      <p className="text-xs text-[#64748B] leading-relaxed pt-1 border-t border-[#EFF4F1]">
                        {labour.desc}
                      </p>
                    </div>

                    <OpenQuoteModalButton
                      service={`NEW SETUP (${type.title.toUpperCase()})`}
                      tankType={type.title}
                      className="w-full py-2.5 rounded-lg bg-[#EFF4F1] hover:bg-[#15803D] border border-[#DCE4DF] hover:border-[#15803D] text-xs font-bold uppercase tracking-wider text-[#0F172A] hover:text-white transition-colors cursor-pointer text-center block"
                    >
                      Inquire About {type.title}
                    </OpenQuoteModalButton>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. TANK SIZE SELECTOR */}
          <div className="space-y-8 border-t border-[#DCE4DF] pt-14">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#15803D]">
                CHOOSE YOUR FOOTPRINT
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                1 ft Desktop to 6 ft Statement Tanks
              </h2>
            </div>

            <TankSizeSelector />
          </div>

          {/* 4. TURNKEY INCLUSIONS & 4-STEP PROCESS */}
          <div className="space-y-10 border-t border-[#DCE4DF] pt-14">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284C7]">
                WHAT WE HANDLE
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0F172A] font-bold">
                Turnkey Build &amp; Commissioning Scope
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TURNKEY_INCLUSIONS.map((section, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-[#DCE4DF] p-5 shadow-xs space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#15803D]" />
                    <h3 className="text-sm font-serif text-[#0F172A] font-bold">
                      {section.category}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#475569]">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
              {setupSteps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl bg-[#EFF4F1] border border-[#DCE4DF] p-5 space-y-1.5"
                >
                  <span className="font-mono text-lg font-extrabold text-[#0284C7] block">
                    {s.step}
                  </span>
                  <h3 className="text-base font-serif text-[#0F172A] font-bold">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. CTA */}
          <div className="p-10 rounded-2xl bg-[#0B1F2A] text-white text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Plan Your Custom Aquarium
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              Send a photo of the wall or corner you have in mind on WhatsApp for a free layout recommendation and quote.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <OpenQuoteModalButton
                service="NEW SETUP"
                className="px-7 py-3.5 rounded-lg bg-[#15803D] hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </OpenQuoteModalButton>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I would like to schedule a custom aquarium setup consultation in Bengaluru."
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
          </div>
        </div>
      </div>
    </>
  );
}
