import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle, ShieldCheck, CheckCircle2, Layers } from "lucide-react";
import { BRAND, getWhatsAppUrl } from "@/lib/constants";
import { AQUARIUM_TYPES, TURNKEY_INCLUSIONS } from "@/lib/data/setup";
import { TankSizeSelector } from "@/components/ui/TankSizeSelector";
import { OpenQuoteModalButton } from "@/components/ui/OpenQuoteModalButton";
import { generateBreadcrumbSchema, BASE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Custom Aquarium Setup Bengaluru (1ft – 6ft)",
  description:
    "Turnkey custom freshwater, planted, and marine fish aquariums from 1 ft to 6 ft in Bengaluru. Design, fabrication, cabinetry, leak testing, and setup.",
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
      price: "from ₹2,999 + transportation",
      desc: "Cabinet leveling, filtration assembly, gravel/sand layout, water conditioning, and biological seeding.",
    },
    {
      title: "Planted Nature Aquascape",
      price: "from ₹6,999 + transportation",
      desc: "Aquasoil grading, stone/driftwood hardscaping, aquatic planting, CO₂ regulator tuning, and lighting setup.",
    },
    {
      title: "Marine Fish Setup",
      price: "from ₹12,999 + transportation",
      desc: "Sump plumbing, skimmer commissioning, optical salinity calibration, rock bonding, and saltwater cycle start.",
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

      <div className="bg-white text-[#0A0A0A] py-14 sm:py-18 w-full">
        <div className="w-full px-4 sm:px-8 lg:px-14 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 border border-neutral-300 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
                CUSTOM AQUARIUM BUILDS · 1 FT TO 6 FT
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif text-[#0A0A0A] tracking-tight leading-[1.15] font-bold">
                Custom Aquariums, Built for Your Space.
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                We design, source, fabricate, and install complete freshwater, planted, and marine fish saltwater systems across Bengaluru—from compact desktop cubes to 6 ft living-room displays.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <OpenQuoteModalButton
                  service="NEW SETUP"
                  className="px-7 py-3.5 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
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
                  className="px-6 py-3.5 rounded-lg bg-white hover:bg-neutral-100 border border-neutral-300 text-xs font-bold uppercase tracking-wider text-[#0A0A0A] flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {setupShowcasePhotos.map((photo, idx) => (
                <div
                  key={photo.src}
                  className={`relative rounded-xl overflow-hidden border border-neutral-200 bg-black shadow-md ${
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
                  <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-white/95 text-[10px] font-bold text-[#0A0A0A]">
                    {photo.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 pt-12 border-t border-neutral-200">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                ECOSYSTEMS &amp; SETUP LABOUR
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                Three Setup Categories
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                Already bought your own tank, or want a complete turnkey build? Setup labour rates start from:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {AQUARIUM_TYPES.map((type, idx) => {
                const labour = labourTiers[idx];
                return (
                  <div
                    key={type.id}
                    className="rounded-2xl bg-neutral-50 border border-neutral-200 hover:border-[#0A0A0A] p-7 flex flex-col justify-between shadow-xs space-y-5 transition-colors"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-[0.14em] text-neutral-500">
                          {type.subtitle}
                        </span>
                        <span className="text-xs font-bold text-[#0A0A0A]">
                          Labour {labour.price}
                        </span>
                      </div>
                      <h3 className="text-2xl font-serif text-[#0A0A0A] font-bold">
                        {type.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        {type.description}
                      </p>
                      <p className="text-xs text-neutral-500 leading-relaxed pt-2 border-t border-neutral-200">
                        {labour.desc}
                      </p>
                    </div>

                    <OpenQuoteModalButton
                      service={`NEW SETUP (${type.title.toUpperCase()})`}
                      tankType={type.title}
                      className="w-full py-2.5 rounded-lg bg-white hover:bg-[#0A0A0A] border border-neutral-300 hover:border-[#0A0A0A] text-xs font-bold uppercase tracking-wider text-[#0A0A0A] hover:text-white transition-colors cursor-pointer text-center block"
                    >
                      Inquire About {type.title}
                    </OpenQuoteModalButton>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-8 border-t border-neutral-200 pt-14">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                CHOOSE YOUR FOOTPRINT
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                1 ft Desktop to 6 ft Statement Tanks
              </h2>
            </div>

            <TankSizeSelector />
          </div>

          <div className="space-y-10 border-t border-neutral-200 pt-14">
            <div className="max-w-2xl space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
                WHAT WE HANDLE
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#0A0A0A] font-bold">
                Turnkey Build &amp; Commissioning Scope
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TURNKEY_INCLUSIONS.map((section, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-neutral-200 p-5 shadow-xs space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#0A0A0A]" />
                    <h3 className="text-sm font-serif text-[#0A0A0A] font-bold">
                      {section.category}
                    </h3>
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-600">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A] flex-shrink-0 mt-0.5" />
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
                  className="rounded-xl bg-neutral-50 border border-neutral-200 p-5 space-y-1.5"
                >
                  <span className="font-mono text-lg font-extrabold text-[#0A0A0A] block">
                    {s.step}
                  </span>
                  <h3 className="text-base font-serif text-[#0A0A0A] font-bold">
                    {s.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="p-6 sm:p-7 rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>On-Site Leak Test &amp; Installation Workmanship Policy</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Every custom aquarium build we install is water-filled and pressure-inspected on site before handover. Our workmanship covers silicone seam integrity and all stand-to-sump/canister plumbing joints installed by our crew.
                </p>
              </div>
              <a
                href="/maintenance"
                className="px-5 py-3 rounded-lg bg-[#0A0A0A] hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors flex-shrink-0 text-center"
              >
                View Maintenance Plans
              </a>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl bg-[#0A0A0A] text-white text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold">
              Plan Your Custom Aquarium
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-lg mx-auto">
              Send wall measurements or space photos via WhatsApp, or use our structured booking form with size and budget filters.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <a
                href="/contact"
                className="px-7 py-3.5 rounded-lg bg-white hover:bg-neutral-200 text-[#0A0A0A] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <span>Open Structured Booking Form</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={getWhatsAppUrl(
                  "Hi Creators Aquarium, I would like to schedule a custom aquarium setup consultation in Bengaluru."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Space Photos</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
